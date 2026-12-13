const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Category = require('../models/Category');
const Question = require('../models/Question');
const QuizAttempt = require('../models/QuizAttempt');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

function escapeRegex(str) {
    return String(str || '').replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

function sanitizeText(str, maxLen = 1000) {
    if (typeof str !== 'string') return '';
    return str
        .trim()
        .slice(0, maxLen)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Lightweight per-IP rate limiter for public write endpoints (comments, contact, error reports)
const publicWriteBuckets = new Map();
function publicWriteRateLimiter(maxPerWindow = 20, windowMs = 15 * 60 * 1000) {
    return (req, res, next) => {
        const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
        const key = `${ip}:${req.path}`;
        const now = Date.now();
        const rec = publicWriteBuckets.get(key) || { count: 0, resetAt: now + windowMs };
        if (now > rec.resetAt) {
            rec.count = 0;
            rec.resetAt = now + windowMs;
        }
        rec.count += 1;
        publicWriteBuckets.set(key, rec);
        if (rec.count > maxPerWindow) {
            return res.status(429).json({ message: 'Too many requests. Please try again later.' });
        }
        next();
    };
}

// Empty-by-default runtime stores (populated strictly by authenticated admin actions or genuine user submissions; never seeded with fabricated stats)
let adminJobsStore = [];
let adminNotesStore = [];
let adminReportedErrorsStore = [];
let adminContactMessagesStore = [];

// =========================================================================
// PUBLIC READ ROUTES (Categories, Questions, Stats)
// =========================================================================

// Get all categories with question counts and subcategory stats
router.get('/categories/with-counts', async (req, res) => {
    try {
        const [categories, stats] = await Promise.all([
            Category.find().sort({ name: 1 }).lean(),
            Question.aggregate([
                {
                    $group: {
                        _id: '$category',
                        questionCount: { $sum: 1 },
                        subcategories: {
                            $addToSet: {
                                $cond: [
                                    {
                                        $and: [
                                            { $ne: ['$subCategory', null] },
                                            { $ne: ['$subCategory', ''] }
                                        ]
                                    },
                                    '$subCategory',
                                    '$$REMOVE'
                                ]
                            }
                        }
                    }
                }
            ])
        ]);

        const statsMap = new Map();
        stats.forEach(s => {
            if (s._id) statsMap.set(s._id.toString(), s);
        });

        const categoriesWithStats = categories.map(cat => {
            const stat = statsMap.get(cat._id.toString());
            const subcats = (stat && Array.isArray(stat.subcategories)) ? stat.subcategories : [];
            return {
                ...cat,
                questionCount: stat ? stat.questionCount : 0,
                subcategoriesCount: subcats.length,
                subcategories: subcats
            };
        });

        res.json(categoriesWithStats);
    } catch (err) {
        console.error('Error fetching categories with counts:', err);
        res.status(500).json({ message: 'Failed to retrieve categories.' });
    }
});

// Get subcategories for a specific category ID or Name
router.get('/categories/:id/subcategories', async (req, res) => {
    try {
        let catId = String(req.params.id || '').trim();
        if (!mongoose.Types.ObjectId.isValid(catId)) {
            const foundCat = await Category.findOne({
                name: new RegExp('^' + escapeRegex(catId) + '$', 'i')
            });
            if (foundCat) catId = foundCat._id;
            else return res.json([]);
        }

        const subcategories = await Question.distinct('subCategory', {
            category: catId,
            subCategory: { $ne: '', $exists: true }
        });

        res.json(subcategories);
    } catch (err) {
        console.error('Error fetching subcategories:', err);
        res.status(500).json({ message: 'Failed to retrieve subcategories.' });
    }
});

// Get all categories
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.json(categories);
    } catch (err) {
        console.error('Error fetching categories:', err);
        res.status(500).json({ message: 'Failed to retrieve categories.' });
    }
});

// Get all questions (with optional filters and pagination)
router.get('/questions', async (req, res) => {
    try {
        const query = {};
        if (req.query.category && typeof req.query.category === 'string') {
            if (mongoose.Types.ObjectId.isValid(req.query.category)) {
                query.category = req.query.category;
            } else {
                const catObj = await Category.findOne({
                    name: new RegExp('^' + escapeRegex(req.query.category.trim()) + '$', 'i')
                });
                if (catObj) {
                    query.category = catObj._id;
                } else {
                    return res.json({ questions: [], currentPage: 1, totalPages: 0, totalQuestions: 0 });
                }
            }
        }
        if (req.query.difficulty && typeof req.query.difficulty === 'string') {
            const allowedDiffs = ['Easy', 'Medium', 'Hard'];
            if (allowedDiffs.includes(req.query.difficulty)) {
                query.difficulty = req.query.difficulty;
            }
        }
        if (req.query.subCategory && typeof req.query.subCategory === 'string') {
            query.subCategory = { $regex: new RegExp('^' + escapeRegex(req.query.subCategory.trim()) + '$', 'i') };
        }
        if (req.query.search && typeof req.query.search === 'string' && req.query.search.trim()) {
            const safeSearch = escapeRegex(req.query.search.trim().slice(0, 120));
            const searchRegex = new RegExp(safeSearch, 'i');
            query.$or = [
                { questionText: searchRegex },
                { 'options.A': searchRegex },
                { 'options.B': searchRegex },
                { 'options.C': searchRegex },
                { 'options.D': searchRegex },
                { explanation: searchRegex }
            ];
        }

        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const limit = Math.min(200, Math.max(1, parseInt(req.query.limit, 10) || 10));
        const skip = (page - 1) * limit;

        const totalQuestions = await Question.countDocuments(query);
        const totalPages = Math.ceil(totalQuestions / limit);

        const questions = await Question.find(query)
            .populate('category', 'name')
            .skip(skip)
            .limit(limit);

        res.json({
            questions,
            currentPage: page,
            totalPages,
            totalQuestions
        });
    } catch (err) {
        console.error('Error fetching questions:', err);
        res.status(500).json({ message: 'Failed to retrieve questions.' });
    }
});

// Get a single question
router.get('/questions/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid question ID.' });
        }
        const question = await Question.findById(req.params.id).populate('category', 'name');
        if (!question) return res.status(404).json({ message: 'Question not found.' });
        res.json(question);
    } catch (err) {
        console.error('Error fetching question:', err);
        res.status(500).json({ message: 'Failed to retrieve question.' });
    }
});

// Public aggregate stats (real DB document counts only)
router.get('/stats', async (req, res) => {
    try {
        const [categoriesCount, questionsCount] = await Promise.all([
            Category.countDocuments(),
            Question.countDocuments()
        ]);
        res.json({ categories: categoriesCount, questions: questionsCount });
    } catch (err) {
        console.error('Error fetching stats:', err);
        res.status(500).json({ message: 'Failed to retrieve statistics.' });
    }
});

// =========================================================================
// PUBLIC INTERACTIVE ROUTES (Comments, Contact, Error Reporting, Quiz)
// =========================================================================

// Add a comment to a question (Rate-limited, Sanitized & Validated)
router.post('/questions/:id/comments', publicWriteRateLimiter(15), async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid question ID.' });
        }
        const question = await Question.findById(req.params.id);
        if (!question) return res.status(404).json({ message: 'Question not found.' });

        if (!req.body || typeof req.body.text !== 'string') {
            return res.status(400).json({ message: 'Comment text is required and must be a string.' });
        }

        const rawText = req.body.text.trim();
        if (rawText.length < 2 || rawText.length > 500) {
            return res.status(400).json({ message: 'Comment must be between 2 and 500 characters.' });
        }

        const cleanText = sanitizeText(rawText, 500);
        if (!question.comments) question.comments = [];
        if (question.comments.length >= 100) {
            return res.status(400).json({ message: 'Maximum comment limit reached for this question.' });
        }

        question.comments.push({ text: cleanText, date: new Date() });
        await question.save();
        res.status(201).json(question.comments);
    } catch (err) {
        console.error('Error saving comment:', err);
        res.status(500).json({ message: 'Failed to save comment.' });
    }
});

// Public Contact Form Submission (Rate-limited & Sanitized)
router.post('/contact', publicWriteRateLimiter(10), (req, res) => {
    const { name, email, category, subject, message } = req.body || {};
    const cleanName = sanitizeText(name, 120);
    const cleanEmail = String(email || '').trim().slice(0, 160);
    const cleanCategory = sanitizeText(category || 'General', 80);
    const cleanSubject = sanitizeText(subject, 200);
    const cleanMessage = sanitizeText(message, 2500);

    if (!cleanName || cleanName.length < 2) {
        return res.status(400).json({ message: 'Please provide your full name (at least 2 characters).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    if (!cleanSubject || cleanSubject.length < 3) {
        return res.status(400).json({ message: 'Please provide a brief subject.' });
    }
    if (!cleanMessage || cleanMessage.length < 10) {
        return res.status(400).json({ message: 'Please provide message details (at least 10 characters).' });
    }

    const entry = {
        id: 'msg_' + Date.now(),
        name: cleanName,
        email: cleanEmail,
        category: cleanCategory,
        subject: cleanSubject,
        message: cleanMessage,
        receivedAt: new Date().toISOString(),
        status: 'Received'
    };

    adminContactMessagesStore.unshift(entry);
    if (adminContactMessagesStore.length > 500) adminContactMessagesStore.length = 500;

    if (cleanCategory.toLowerCase().includes('error')) {
        adminReportedErrorsStore.unshift({
            id: 'rep_' + Date.now(),
            questionId: 'contact-form',
            questionText: cleanSubject,
            reportedBy: cleanEmail,
            reportType: 'User Correction Report',
            userComment: cleanMessage,
            status: 'Pending',
            reportedDate: new Date().toISOString().split('T')[0]
        });
        if (adminReportedErrorsStore.length > 500) adminReportedErrorsStore.length = 500;
    }

    res.status(201).json({
        message: 'Your inquiry has been received and logged for review.',
        referenceId: entry.id
    });
});

// Public Question Error Report Endpoint (Rate-limited & Sanitized)
router.post('/report-error', publicWriteRateLimiter(15), (req, res) => {
    const { questionId, questionText, reportType, userComment, reportedBy } = req.body || {};
    const cleanComment = sanitizeText(userComment, 1000);
    if (!cleanComment || cleanComment.length < 5) {
        return res.status(400).json({ message: 'Please describe the error (at least 5 characters).' });
    }

    const report = {
        id: 'rep_' + Date.now(),
        questionId: sanitizeText(String(questionId || 'unknown'), 80),
        questionText: sanitizeText(String(questionText || ''), 400),
        reportedBy: sanitizeText(String(reportedBy || 'Anonymous'), 160),
        reportType: sanitizeText(String(reportType || 'Answer Key / Factual Correction'), 80),
        userComment: cleanComment,
        status: 'Pending',
        reportedDate: new Date().toISOString().split('T')[0]
    };

    adminReportedErrorsStore.unshift(report);
    if (adminReportedErrorsStore.length > 500) adminReportedErrorsStore.length = 500;

    res.status(201).json({
        message: 'Correction report submitted for editorial review.',
        reportId: report.id
    });
});

// Generate Quiz Questions (omits correct answers to prevent client-side cheating)
router.get('/quiz/generate', async (req, res) => {
    try {
        const query = {};

        if (req.query.categoryId && typeof req.query.categoryId === 'string') {
            if (!mongoose.Types.ObjectId.isValid(req.query.categoryId)) {
                return res.status(400).json({ message: 'Invalid categoryId.' });
            }
            query.category = new mongoose.Types.ObjectId(req.query.categoryId);
        }
        if (req.query.subCategory && typeof req.query.subCategory === 'string') {
            query.subCategory = req.query.subCategory.trim();
        }
        if (req.query.difficulty && req.query.difficulty !== 'Mixed') {
            const allowedDiffs = ['Easy', 'Medium', 'Hard'];
            if (allowedDiffs.includes(req.query.difficulty)) {
                query.difficulty = req.query.difficulty;
            }
        }

        const limit = Math.min(200, Math.max(1, parseInt(req.query.limit, 10) || 10));

        const questions = await Question.aggregate([
            { $match: query },
            { $sample: { size: limit } }
        ]);

        if (!questions || questions.length === 0) {
            return res.status(404).json({ message: 'No questions found for the selected criteria.' });
        }

        await Category.populate(questions, { path: 'category', select: 'name' });

        const sanitizedQuestions = questions.map(q => ({
            _id: q._id,
            questionText: q.questionText,
            options: q.options,
            category: q.category,
            subCategory: q.subCategory,
            difficulty: q.difficulty
        }));

        res.json(sanitizedQuestions);
    } catch (err) {
        console.error('Error generating quiz:', err);
        res.status(500).json({ message: 'Failed to generate quiz.' });
    }
});

// Submit Quiz and Grade
router.post('/quiz/submit', publicWriteRateLimiter(30), async (req, res) => {
    try {
        const { categoryName, subCategory, answers, timeTaken, negativeMarking = 0 } = req.body || {};

        if (!answers || !Array.isArray(answers) || answers.length === 0 || answers.length > 250) {
            return res.status(400).json({ message: 'Invalid submission format (1 to 250 answers required).' });
        }

        const negMarkVal = Math.min(1, Math.max(0, parseFloat(negativeMarking) || 0));
        let correctCount = 0;
        let wrongCount = 0;
        let unattemptedCount = 0;
        const gradedResults = [];

        const validIds = answers
            .map(a => a && a.questionId)
            .filter(id => mongoose.Types.ObjectId.isValid(id));
        const dbQuestions = await Question.find({ _id: { $in: validIds } }).lean();
        const qMap = new Map(dbQuestions.map(q => [q._id.toString(), q]));

        for (const ans of answers) {
            const question = ans && ans.questionId ? qMap.get(String(ans.questionId)) : null;
            if (question) {
                const isAttempted = ans.selectedAnswer !== null && ans.selectedAnswer !== undefined && ans.selectedAnswer !== '' && ans.selectedAnswer !== 'None';
                const isCorrect = isAttempted && question.correctAnswer === ans.selectedAnswer;

                if (isCorrect) correctCount++;
                else if (isAttempted) wrongCount++;
                else unattemptedCount++;

                gradedResults.push({
                    questionId: question._id,
                    questionText: question.questionText,
                    options: question.options,
                    selectedAnswer: ans.selectedAnswer || null,
                    correctAnswer: question.correctAnswer,
                    isCorrect,
                    isAttempted,
                    explanation: question.explanation
                });
            }
        }

        const totalQuestions = gradedResults.length || answers.length;
        const penaltyDeducted = +(wrongCount * negMarkVal).toFixed(2);
        const rawScore = +(correctCount - penaltyDeducted).toFixed(2);
        const finalScore = Math.max(0, rawScore);
        const percentage = totalQuestions > 0 ? +((finalScore / totalQuestions) * 100).toFixed(2) : 0;

        const quizAttempt = new QuizAttempt({
            categoryName: sanitizeText(String(categoryName || 'Mixed'), 120),
            subCategory: sanitizeText(String(subCategory || 'All'), 120),
            score: finalScore,
            totalQuestions,
            percentage,
            timeTaken: Math.max(0, parseInt(timeTaken, 10) || 0),
            negativeMarking: negMarkVal,
            penaltyDeducted,
            correctCount,
            wrongCount,
            unattemptedCount
        });

        await quizAttempt.save();

        res.status(200).json({
            score: finalScore,
            rawScore,
            correctCount,
            wrongCount,
            unattemptedCount,
            negativeMarking: negMarkVal,
            penaltyDeducted,
            totalQuestions,
            percentage,
            timeTaken: quizAttempt.timeTaken,
            gradedResults,
            attemptId: quizAttempt._id
        });
    } catch (err) {
        console.error('Error submitting quiz:', err);
        res.status(500).json({ message: 'Failed to grade quiz submission.' });
    }
});

// =========================================================================
// PROTECTED ADMINISTRATOR ROUTES (Require valid Admin JWT via verifyAdmin)
// =========================================================================

// Create a category (Admin only)
router.post('/categories', verifyAdmin, async (req, res) => {
    const name = sanitizeText(req.body && req.body.name, 120);
    const description = sanitizeText(req.body && req.body.description, 500);
    if (!name) return res.status(400).json({ message: 'Category name is required.' });
    try {
        const category = new Category({ name, description });
        const newCategory = await category.save();
        res.status(201).json(newCategory);
    } catch (err) {
        res.status(400).json({ message: 'Unable to create category.' });
    }
});

// Delete a category (Admin only)
router.delete('/categories/:id', verifyAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid category ID.' });
        }
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ message: 'Category not found.' });
        await category.deleteOne();
        await Question.deleteMany({ category: req.params.id });
        res.json({ message: 'Category and its questions deleted.' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to delete category.' });
    }
});

// Create a question (Admin only)
router.post('/questions', verifyAdmin, async (req, res) => {
    try {
        const { questionText, options, correctAnswer, explanation, category, subCategory, difficulty } = req.body || {};
        if (!questionText || !options || !correctAnswer || !category) {
            return res.status(400).json({ message: 'questionText, options, correctAnswer, and category are required.' });
        }
        const question = new Question({
            questionText: String(questionText).trim(),
            options,
            correctAnswer: String(correctAnswer).trim(),
            explanation: String(explanation || '').trim(),
            category,
            subCategory: String(subCategory || '').trim(),
            difficulty: ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium'
        });
        const newQuestion = await question.save();
        res.status(201).json(newQuestion);
    } catch (err) {
        res.status(400).json({ message: 'Unable to create question.' });
    }
});

// Update / Edit a Question (Admin only)
router.put('/questions/:id', verifyAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid question ID.' });
        }
        const question = await Question.findById(req.params.id);
        if (!question) return res.status(404).json({ message: 'Question not found.' });

        if (req.body.questionText) question.questionText = String(req.body.questionText).trim();
        if (req.body.options) question.options = req.body.options;
        if (req.body.correctAnswer) question.correctAnswer = String(req.body.correctAnswer).trim();
        if (req.body.explanation !== undefined) question.explanation = String(req.body.explanation).trim();
        if (req.body.category) question.category = req.body.category;
        if (req.body.subCategory !== undefined) question.subCategory = String(req.body.subCategory).trim();
        if (req.body.difficulty && ['Easy', 'Medium', 'Hard'].includes(req.body.difficulty)) {
            question.difficulty = req.body.difficulty;
        }

        const updated = await question.save();
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: 'Unable to update question.' });
    }
});

// Delete a question (Admin only)
router.delete('/questions/:id', verifyAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid question ID.' });
        }
        const question = await Question.findById(req.params.id);
        if (!question) return res.status(404).json({ message: 'Question not found.' });
        await question.deleteOne();
        res.json({ message: 'Question deleted.' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to delete question.' });
    }
});

// Bulk MCQ Upload Endpoint (Admin only)
router.post('/questions/bulk', verifyAdmin, async (req, res) => {
    try {
        const { questions } = req.body || {};
        if (!Array.isArray(questions) || questions.length === 0 || questions.length > 500) {
            return res.status(400).json({ message: 'Questions array (1 to 500 items) is required.' });
        }

        let insertedCount = 0;
        const errors = [];

        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            if (!q || !q.questionText || !q.options || !q.correctAnswer) {
                errors.push({ index: i, error: 'Missing mandatory fields (questionText, options, correctAnswer)' });
                continue;
            }
            try {
                const newQ = new Question({
                    questionText: String(q.questionText).trim(),
                    options: q.options,
                    correctAnswer: String(q.correctAnswer).trim(),
                    explanation: String(q.explanation || '').trim(),
                    category: q.category || 'General Knowledge',
                    subCategory: String(q.subCategory || '').trim(),
                    difficulty: ['Easy', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Medium'
                });
                await newQ.save();
                insertedCount++;
            } catch (saveErr) {
                errors.push({ index: i, error: 'Validation failed' });
            }
        }

        res.status(200).json({
            message: `Processed bulk upload. Inserted ${insertedCount} of ${questions.length} MCQs.`,
            insertedCount,
            totalRequested: questions.length,
            errors
        });
    } catch (err) {
        res.status(500).json({ message: 'Bulk upload failed.' });
    }
});

// Get Recent Quiz Attempts (Admin only)
router.get('/quiz/attempts', verifyAdmin, async (req, res) => {
    try {
        const attempts = await QuizAttempt.find().sort({ date: -1 }).limit(50);
        res.json(attempts);
    } catch (err) {
        res.status(500).json({ message: 'Failed to retrieve quiz attempts.' });
    }
});

// Admin Job Advertisements Routes (Admin only)
router.get('/admin/jobs', verifyAdmin, (req, res) => {
    res.json(adminJobsStore);
});

router.post('/admin/jobs', verifyAdmin, (req, res) => {
    const body = req.body || {};
    const newJob = {
        id: 'job_' + Date.now(),
        title: sanitizeText(body.title || 'Untitled Post', 160),
        department: sanitizeText(body.department || '', 160),
        advtNo: sanitizeText(body.advtNo || '', 80),
        vacancies: Math.max(0, parseInt(body.vacancies, 10) || 0),
        qualification: sanitizeText(body.qualification || '', 300),
        ageLimit: sanitizeText(body.ageLimit || '', 80),
        deadline: sanitizeText(body.deadline || new Date().toISOString().split('T')[0], 30),
        status: sanitizeText(body.status || 'Active', 40),
        pdfUrl: sanitizeText(body.pdfUrl || '', 300),
        applyUrl: sanitizeText(body.applyUrl || '', 300)
    };
    adminJobsStore.unshift(newJob);
    res.status(201).json(newJob);
});

router.delete('/admin/jobs/:id', verifyAdmin, (req, res) => {
    adminJobsStore = adminJobsStore.filter(j => j.id !== req.params.id);
    res.json({ message: 'Job advertisement deleted.' });
});

// Admin Notes and PDFs Routes (Admin only)
router.get('/admin/notes', verifyAdmin, (req, res) => {
    res.json(adminNotesStore);
});

router.post('/admin/notes', verifyAdmin, (req, res) => {
    const body = req.body || {};
    const newNote = {
        id: 'note_' + Date.now(),
        title: sanitizeText(body.title || 'Untitled Study Resource', 200),
        exam: sanitizeText(body.exam || 'CSS & PMS', 100),
        fileType: sanitizeText(body.fileType || 'PDF Document', 50),
        fileSize: sanitizeText(body.fileSize || '', 40),
        downloads: 0,
        uploadedAt: new Date().toISOString().split('T')[0],
        url: sanitizeText(body.url || '', 300),
        description: sanitizeText(body.description || '', 500)
    };
    adminNotesStore.unshift(newNote);
    res.status(201).json(newNote);
});

router.delete('/admin/notes/:id', verifyAdmin, (req, res) => {
    adminNotesStore = adminNotesStore.filter(n => n.id !== req.params.id);
    res.json({ message: 'Study resource deleted.' });
});

// Admin Reported Errors & Contact Inquiries Routes (Admin only)
router.get('/admin/reported-errors', verifyAdmin, (req, res) => {
    res.json(adminReportedErrorsStore);
});

router.post('/admin/reported-errors/:id/resolve', verifyAdmin, (req, res) => {
    const item = adminReportedErrorsStore.find(r => r.id === req.params.id);
    if (!item) return res.status(404).json({ message: 'Reported issue not found.' });
    const allowedStatuses = ['Pending', 'In Review', 'Resolved', 'Rejected'];
    const requested = req.body && req.body.status;
    item.status = allowedStatuses.includes(requested) ? requested : 'Resolved';
    res.json({ message: 'Report status updated.', report: item });
});

router.get('/admin/contact-messages', verifyAdmin, (req, res) => {
    res.json(adminContactMessagesStore);
});

// Admin Pageviews Route (Admin only; returns empty real telemetry notice instead of fabricated counts)
router.get('/admin/pageviews', verifyAdmin, (req, res) => {
    res.json([]);
});

module.exports = router;
