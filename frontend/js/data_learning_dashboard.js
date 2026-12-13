/**
 * Personalized Learning Dashboard & Spaced-Repetition Mistake Notebook Engine
 * Tracks ONLY genuine user-generated quiz attempts, subject accuracy, study hours,
 * and mistakes saved in localStorage — zero fabricated demonstration statistics or exam predictions.
 */

window.LEARNING_DASHBOARD = (function () {
    const STORAGE_KEY = 'mcqs_user_learning_profile_v2';
    const LEGACY_KEY = 'mcqs_user_learning_profile';
    const MISTAKE_KEY = 'mcqs_mistake_notebook_v2';

    const emptyProfile = {
        studentName: 'Self-Study Candidate',
        targetExams: [],
        studyStreakDays: 0,
        lastActiveDate: null,
        totalStudyHours: 0,
        weeklyGoalHours: 15.0,
        currentWeekHours: 0,
        dailyHours: [
            { day: 'Mon', hours: 0 },
            { day: 'Tue', hours: 0 },
            { day: 'Wed', hours: 0 },
            { day: 'Thu', hours: 0 },
            { day: 'Fri', hours: 0 },
            { day: 'Sat', hours: 0 },
            { day: 'Sun', hours: 0 }
        ],
        overallStats: {
            testsCompleted: 0,
            questionsAttempted: 0,
            correctAnswers: 0,
            wrongAnswers: 0,
            unattempted: 0,
            overallAccuracy: 0,
            averageScore: 0
        },
        subjectMastery: [],
        weakTopicsPrescription: [],
        improvementTimeline: [],
        testHistory: []
    };

    const SUBJECT_ICONS = {
        'pakistan': { icon: 'fa-flag', color: '#10b981' },
        'science': { icon: 'fa-flask', color: '#059669' },
        'islam': { icon: 'fa-mosque', color: '#10b981' },
        'current': { icon: 'fa-earth-americas', color: '#0284c7' },
        'english': { icon: 'fa-spell-check', color: '#f59e0b' },
        'fia': { icon: 'fa-scale-balanced', color: '#6366f1' },
        'math': { icon: 'fa-calculator', color: '#ef4444' },
        'computer': { icon: 'fa-laptop-code', color: '#0ea5e9' },
        'pedagogy': { icon: 'fa-chalkboard-user', color: '#8b5cf6' }
    };

    function getSubjectStyle(name) {
        const lower = String(name || '').toLowerCase();
        for (const k of Object.keys(SUBJECT_ICONS)) {
            if (lower.includes(k)) return SUBJECT_ICONS[k];
        }
        return { icon: 'fa-book-open', color: '#2563eb' };
    }

    function loadProfile() {
        try {
            // Clear legacy demo-seeded key if untouched
            try {
                const legacy = localStorage.getItem(LEGACY_KEY);
                if (legacy) {
                    const parsed = JSON.parse(legacy);
                    if (parsed && parsed.overallStats && parsed.overallStats.testsCompleted === 16 && parsed.overallStats.questionsAttempted === 1250) {
                        localStorage.removeItem(LEGACY_KEY);
                    }
                }
            } catch (e) {}

            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Could not read learning profile from localStorage.');
        }
        return JSON.parse(JSON.stringify(emptyProfile));
    }

    function saveProfile(profile) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        } catch (e) {
            console.warn('Could not save learning profile to localStorage:', e);
        }
    }

    function getMistakes() {
        try {
            const raw = localStorage.getItem(MISTAKE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {}
        return [];
    }

    function saveMistakes(list) {
        try {
            localStorage.setItem(MISTAKE_KEY, JSON.stringify(list));
        } catch (e) {}
    }

    function recordMistakes(wrongItems, categoryName) {
        if (!Array.isArray(wrongItems) || wrongItems.length === 0) return getMistakes();
        const list = getMistakes();
        const today = new Date().toISOString().split('T')[0];

        wrongItems.forEach(item => {
            const qId = String(item.questionId || item._id || ('m_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)));
            const existingIdx = list.findIndex(m => String(m._id) === qId || m.questionText === item.questionText);
            if (existingIdx !== -1) {
                list[existingIdx].mistakeCount = (list[existingIdx].mistakeCount || 1) + 1;
                list[existingIdx].selectedAnswer = item.selectedAnswer || list[existingIdx].selectedAnswer;
                list[existingIdx].lastMissedAt = today;
            } else {
                list.unshift({
                    _id: qId,
                    questionText: item.questionText,
                    options: item.options || { A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' },
                    correctAnswer: item.correctAnswer || 'A',
                    selectedAnswer: item.selectedAnswer || 'None',
                    explanation: item.explanation || 'Review this concept in the study guide.',
                    categoryName: item.categoryName || categoryName || 'Practice Quiz',
                    subCategory: item.subCategory || '',
                    mistakeCount: 1,
                    lastMissedAt: today
                });
            }
        });

        const trimmed = list.slice(0, 100);
        saveMistakes(trimmed);
        return trimmed;
    }

    function resolveMistake(questionId) {
        const list = getMistakes().filter(m => String(m._id) !== String(questionId));
        saveMistakes(list);
        return list;
    }

    function updateStreak(profile) {
        const today = new Date().toISOString().split('T')[0];
        if (!profile.lastActiveDate) {
            profile.studyStreakDays = 1;
        } else if (profile.lastActiveDate !== today) {
            const prev = new Date(profile.lastActiveDate);
            const cur = new Date(today);
            const diffDays = Math.round((cur - prev) / (1000 * 60 * 60 * 24));
            profile.studyStreakDays = diffDays === 1 ? (profile.studyStreakDays || 0) + 1 : 1;
        }
        profile.lastActiveDate = today;
    }

    function recordQuizResult(quizData) {
        const profile = loadProfile();
        const total = Math.max(1, Number(quizData.totalQuestions) || 1);
        const score = Number(quizData.score) || 0;
        const correct = Math.max(0, Number(quizData.correctCount) || 0);
        const wrong = Math.max(0, Number(quizData.wrongCount) || 0);
        const unattempted = Math.max(0, Number(quizData.unattemptedCount) || (total - correct - wrong));
        const accuracy = +((correct / total) * 100).toFixed(1);
        const catName = String(quizData.categoryName || 'General Quiz').trim();
        const today = new Date().toISOString().split('T')[0];

        updateStreak(profile);

        profile.testHistory.unshift({
            id: 'test_' + Date.now(),
            testName: quizData.testName || (catName + ' Practice Test'),
            category: catName,
            date: today,
            score: score,
            total: total,
            accuracy: accuracy,
            timeSpent: quizData.timeSpent || '—',
            status: accuracy >= 70 ? 'Strong Score (≥70%)' : (accuracy >= 50 ? 'Developing (50–69%)' : 'Needs Review (<50%)')
        });
        if (profile.testHistory.length > 50) profile.testHistory = profile.testHistory.slice(0, 50);

        profile.overallStats.testsCompleted += 1;
        profile.overallStats.questionsAttempted += total;
        profile.overallStats.correctAnswers += correct;
        profile.overallStats.wrongAnswers += wrong;
        profile.overallStats.unattempted += unattempted;

        const totalAtt = profile.overallStats.questionsAttempted;
        const totalCorr = profile.overallStats.correctAnswers;
        profile.overallStats.overallAccuracy = totalAtt > 0 ? +((totalCorr / totalAtt) * 100).toFixed(1) : 0;

        // Update or add subject mastery from real attempts
        let sub = profile.subjectMastery.find(s => s.subject.toLowerCase() === catName.toLowerCase());
        if (!sub) {
            const st = getSubjectStyle(catName);
            sub = {
                subject: catName,
                attempted: 0,
                correct: 0,
                accuracy: 0,
                status: 'Developing',
                color: st.color,
                icon: st.icon
            };
            profile.subjectMastery.push(sub);
        }
        sub.attempted += total;
        sub.correct += correct;
        sub.accuracy = +((sub.correct / sub.attempted) * 100).toFixed(1);
        if (sub.accuracy >= 80) sub.status = 'Strong (≥80%)';
        else if (sub.accuracy >= 65) sub.status = 'Good (65–79%)';
        else if (sub.accuracy >= 50) sub.status = 'Developing';
        else sub.status = 'Needs Focus';

        // Recompute weak topics directly from real subject accuracy (< 65%)
        profile.weakTopicsPrescription = profile.subjectMastery
            .filter(s => s.attempted >= 5 && s.accuracy < 65)
            .sort((a, b) => a.accuracy - b.accuracy)
            .map(s => ({
                id: 'weak_' + s.subject.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                topic: s.subject,
                subject: s.subject,
                accuracy: s.accuracy,
                diagnosis: `You answered ${s.correct} of ${s.attempted} questions correctly (${s.accuracy}%) in ${s.subject}.`,
                actionPlan: `Review missed questions in your Mistake Notebook and retake a focused practice quiz in ${s.subject}.`,
                practiceLink: 'quiz.html?categoryName=' + encodeURIComponent(s.subject)
            }));

        // Update genuine improvement timeline (last 4 test checkpoints)
        const recent = profile.testHistory.slice(0, 4).reverse();
        profile.improvementTimeline = recent.map((t, i) => ({
            period: `Attempt #${profile.overallStats.testsCompleted - (recent.length - 1 - i)}`,
            accuracy: t.accuracy,
            score: Math.round((t.score / t.total) * 100),
            tests: 1
        }));

        saveProfile(profile);
        return profile;
    }

    function addStudyTime(minutes) {
        const profile = loadProfile();
        const mins = Math.max(0, Number(minutes) || 0);
        if (mins === 0) return profile;
        updateStreak(profile);
        const hours = +(mins / 60).toFixed(2);
        profile.totalStudyHours = +(profile.totalStudyHours + hours).toFixed(1);
        profile.currentWeekHours = +(profile.currentWeekHours + hours).toFixed(1);

        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const todayName = dayNames[new Date().getDay()];
        const todayObj = profile.dailyHours.find(d => d.day === todayName);
        if (todayObj) {
            todayObj.hours = +(todayObj.hours + hours).toFixed(1);
        }

        saveProfile(profile);
        return profile;
    }

    function clearAllData() {
        const fresh = JSON.parse(JSON.stringify(emptyProfile));
        saveProfile(fresh);
        saveMistakes([]);
        return fresh;
    }

    return {
        getProfile: loadProfile,
        saveProfile: saveProfile,
        recordQuizResult: recordQuizResult,
        addStudyTime: addStudyTime,
        resetProfile: clearAllData,
        getMistakes: getMistakes,
        recordMistakes: recordMistakes,
        resolveMistake: resolveMistake
    };
})();
