/**
 * CSS Prep Central — Universal Share Suite (MCQs, Quiz Scores, One-Liners, Essays, Articles & Games)
 * Lightweight, zero-dependency, dark-mode aware, mobile-friendly sharing via:
 * WhatsApp, Facebook, X (Twitter), Telegram, LinkedIn, Email, Copy Text, Copy Link & Web Share API.
 */
(function () {
    'use strict';

    if (window.__cssPrepShareInitialized) return;
    var pathLower = (window.location.pathname || '').toLowerCase();
    if (pathLower.indexOf('admin.html') !== -1 || pathLower.indexOf('404.html') !== -1) return;
    window.__cssPrepShareInitialized = true;

    var SITE_NAME = 'CSS Prep Central';
    var BASE_ORIGIN = 'https://www.cssprepcentral.com';

    function getCanonicalUrl() {
        var canon = document.querySelector('link[rel="canonical"]');
        if (canon && canon.href) return canon.href;
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            return window.location.href;
        }
        var file = (window.location.pathname || '').split('/').pop() || '';
        return BASE_ORIGIN + '/' + file;
    }

    function cleanText(str) {
        return String(str || '').replace(/\s+/g, ' ').trim();
    }

    function escHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // =========================================================================
    // 1. INJECT COMPACT, THEME-AWARE STYLES
    // =========================================================================
    function injectStyles() {
        if (document.getElementById('cssprep-share-styles')) return;
        var style = document.createElement('style');
        style.id = 'cssprep-share-styles';
        style.textContent = [
            /* Floating Share FAB (positioned cleanly above Back-to-Top) */
            '#cssprep-share-fab {',
            '  position: fixed; bottom: 78px; right: 24px; z-index: 99998;',
            '  height: 44px; padding: 0 15px; border-radius: 999px;',
            '  background: linear-gradient(135deg, #059669, #047857); color: #ffffff;',
            '  border: 1px solid rgba(255,255,255,0.22); box-shadow: 0 6px 20px rgba(4,120,87,0.38);',
            '  cursor: pointer; display: inline-flex; align-items: center; gap: 7px;',
            '  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;',
            '  font-size: 0.85rem; font-weight: 700; transition: transform 0.2s ease, box-shadow 0.2s ease;',
            '}',
            '#cssprep-share-fab:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(4,120,87,0.5); }',
            '@media (max-width: 640px) {',
            '  #cssprep-share-fab { bottom: 68px; right: 16px; height: 40px; padding: 0 12px; font-size: 0.8rem; }',
            '}',

            /* Inline Card Share Button (MCQs, Reviews, One-Liners) */
            '.cssprep-item-share-btn {',
            '  display: inline-flex; align-items: center; gap: 5px;',
            '  padding: 4px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 700;',
            '  background: rgba(16, 185, 129, 0.1); color: #047857;',
            '  border: 1px solid rgba(16, 185, 129, 0.28); cursor: pointer;',
            '  transition: all 0.16s ease; line-height: 1.3; vertical-align: middle;',
            '  font-family: inherit;',
            '}',
            '.cssprep-item-share-btn:hover { background: #059669; color: #ffffff; border-color: #059669; }',
            'html.dark-mode .cssprep-item-share-btn, body.dark-mode .cssprep-item-share-btn {',
            '  background: rgba(52, 211, 153, 0.14); color: #6ee7b7; border-color: rgba(52, 211, 153, 0.35);',
            '}',
            'html.dark-mode .cssprep-item-share-btn:hover, body.dark-mode .cssprep-item-share-btn:hover {',
            '  background: #10b981; color: #0f172a;',
            '}',
            '.cssprep-ol-share-btn {',
            '  margin-left: auto; flex-shrink: 0; padding: 3px 8px; border-radius: 6px;',
            '  font-size: 0.72rem; font-weight: 600; background: transparent;',
            '  color: #64748b; border: 1px solid rgba(100,116,139,0.28); cursor: pointer;',
            '  display: inline-flex; align-items: center; gap: 4px; transition: all 0.15s ease;',
            '}',
            '.cssprep-ol-share-btn:hover { background: #059669; color: #ffffff; border-color: #059669; }',
            '.ol-item { display: flex; align-items: flex-start; gap: 8px; }',
            '.ol-item .ol-text { flex: 1; }',

            /* Inline Page / Article / Game Share Strip */
            '.cssprep-page-share-bar {',
            '  display: flex; flex-wrap: wrap; align-items: center; gap: 8px;',
            '  margin: 14px 0 6px; padding: 10px 14px; border-radius: 12px;',
            '  background: rgba(15, 23, 42, 0.04); border: 1px solid rgba(148, 163, 184, 0.28);',
            '  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;',
            '}',
            'html.dark-mode .cssprep-page-share-bar, body.dark-mode .cssprep-page-share-bar {',
            '  background: rgba(255, 255, 255, 0.05); border-color: rgba(148, 163, 184, 0.22);',
            '}',
            '.cssprep-share-bar-lbl { font-size: 0.8rem; font-weight: 700; opacity: 0.85; margin-right: 4px; }',
            '.cssprep-sb-pill {',
            '  display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px;',
            '  border-radius: 8px; border: none; font-size: 0.78rem; font-weight: 700;',
            '  cursor: pointer; color: #ffffff; text-decoration: none; transition: transform 0.15s ease, opacity 0.15s ease;',
            '}',
            '.cssprep-sb-pill:hover { transform: translateY(-1px); opacity: 0.92; }',
            '.cssprep-sb-wa { background: #16a34a; }',
            '.cssprep-sb-fb { background: #1877f2; }',
            '.cssprep-sb-x { background: #0f172a; }',
            '.cssprep-sb-tg { background: #0284c7; }',
            '.cssprep-sb-li { background: #0a66c2; }',
            '.cssprep-sb-copy { background: #475569; }',
            '.cssprep-sb-native { background: #7c3aed; }',

            /* Share Score CTA in Quiz Results */
            '.cssprep-score-share-btn {',
            '  display: inline-flex; align-items: center; gap: 8px; padding: 11px 20px;',
            '  border-radius: 10px; border: none; background: #16a34a; color: #ffffff;',
            '  font-weight: 700; font-size: 0.92rem; cursor: pointer;',
            '  box-shadow: 0 4px 12px rgba(22,163,74,0.3); transition: all 0.18s ease;',
            '}',
            '.cssprep-score-share-btn:hover { background: #15803d; transform: translateY(-1px); }',

            /* Modal Backdrop & Card */
            '#cssprep-share-modal {',
            '  position: fixed; inset: 0; z-index: 1000000;',
            '  background: rgba(15, 23, 42, 0.68); backdrop-filter: blur(5px);',
            '  display: none; align-items: center; justify-content: center; padding: 16px;',
            '  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;',
            '}',
            '#cssprep-share-modal.open { display: flex; }',
            '.cssprep-sm-dialog {',
            '  width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto;',
            '  background: #ffffff; color: #0f172a; border-radius: 18px;',
            '  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); border: 1px solid #e2e8f0;',
            '  padding: 22px 22px 20px; position: relative;',
            '}',
            'html.dark-mode .cssprep-sm-dialog, body.dark-mode .cssprep-sm-dialog {',
            '  background: #1e293b; color: #f1f5f9; border-color: #334155;',
            '}',
            '.cssprep-sm-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }',
            '.cssprep-sm-title { margin: 0; font-size: 1.08rem; font-weight: 800; display: flex; align-items: center; gap: 8px; }',
            '.cssprep-sm-close {',
            '  width: 34px; height: 34px; border-radius: 999px; border: 1px solid #cbd5e1;',
            '  background: transparent; color: inherit; cursor: pointer; font-size: 1.1rem;',
            '  display: inline-flex; align-items: center; justify-content: center;',
            '}',
            '.cssprep-sm-close:hover { background: rgba(239,68,68,0.12); color: #ef4444; border-color: #ef4444; }',
            '.cssprep-sm-toggle {',
            '  display: flex; align-items: center; gap: 8px; margin-bottom: 10px;',
            '  font-size: 0.84rem; font-weight: 600; cursor: pointer; user-select: none;',
            '}',
            '.cssprep-sm-preview {',
            '  width: 100%; min-height: 115px; max-height: 220px; resize: vertical;',
            '  padding: 11px 12px; border-radius: 10px; border: 1px solid #cbd5e1;',
            '  background: #f8fafc; color: #0f172a; font-size: 0.84rem; line-height: 1.5;',
            '  font-family: inherit; margin-bottom: 14px; box-sizing: border-box;',
            '}',
            'html.dark-mode .cssprep-sm-preview, body.dark-mode .cssprep-sm-preview {',
            '  background: #0f172a; color: #e2e8f0; border-color: #475569;',
            '}',
            '.cssprep-sm-grid {',
            '  display: grid; grid-template-columns: repeat(auto-fit, minmax(126px, 1fr)); gap: 9px;',
            '}',
            '.cssprep-sm-btn {',
            '  display: inline-flex; align-items: center; justify-content: center; gap: 7px;',
            '  padding: 10px 12px; border-radius: 10px; border: none; color: #ffffff;',
            '  font-size: 0.84rem; font-weight: 700; cursor: pointer; text-decoration: none;',
            '  transition: transform 0.15s ease, opacity 0.15s ease;',
            '}',
            '.cssprep-sm-btn:hover { transform: translateY(-1px); opacity: 0.94; }',

            /* Toast */
            '#cssprep-share-toast {',
            '  position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(16px);',
            '  z-index: 1000001; background: #0f172a; color: #ffffff; padding: 10px 18px;',
            '  border-radius: 999px; font-size: 0.86rem; font-weight: 700;',
            '  box-shadow: 0 10px 28px rgba(0,0,0,0.35); opacity: 0; pointer-events: none;',
            '  transition: all 0.25s ease; border: 1px solid rgba(52,211,153,0.4);',
            '}',
            '#cssprep-share-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }'
        ].join('\n');
        document.head.appendChild(style);
    }

    // =========================================================================
    // 2. TOAST & CLIPBOARD HELPERS
    // =========================================================================
    var toastTimer = null;
    function showToast(msg) {
        var el = document.getElementById('cssprep-share-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'cssprep-share-toast';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove('show');
        }, 2600);
    }

    function copyText(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showToast(successMsg || 'Copied to clipboard!');
            }).catch(function () {
                fallbackCopy(text, successMsg);
            });
        } else {
            fallbackCopy(text, successMsg);
        }
    }

    function fallbackCopy(text, successMsg) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try {
            document.execCommand('copy');
            showToast(successMsg || 'Copied to clipboard!');
        } catch (e) {
            showToast('Select the preview text and copy manually.');
        }
        document.body.removeChild(ta);
    }

    // =========================================================================
    // 3. SHARE MODAL ENGINE
    // =========================================================================
    var currentSharePayload = null;

    function buildFormattedText(payload, includeAnswer) {
        var url = payload.url || getCanonicalUrl();
        if (payload.kind === 'mcq') {
            var lines = [];
            lines.push('📘 MCQ Challenge — ' + SITE_NAME);
            if (payload.topic) lines.push('Topic: ' + payload.topic);
            lines.push('');
            lines.push('Q: ' + payload.question);
            if (payload.options && payload.options.length) {
                lines.push('');
                payload.options.forEach(function (opt) {
                    lines.push(opt);
                });
            }
            if (includeAnswer && payload.answer) {
                lines.push('');
                lines.push('✅ ' + payload.answer);
                if (payload.explanation) {
                    lines.push('💡 ' + payload.explanation);
                }
            } else {
                lines.push('');
                lines.push('🤔 Reply with your answer (A, B, C, or D)!');
            }
            lines.push('');
            lines.push('Practice more MCQs: ' + url);
            return lines.join('\n');
        }
        if (payload.kind === 'fact') {
            return '📌 Study Fact (' + SITE_NAME + ')\n\n' + payload.text + '\n\nRead more: ' + url;
        }
        if (payload.kind === 'score') {
            return '🏆 ' + payload.text + '\n\nTry this test on ' + SITE_NAME + ': ' + url;
        }
        return (payload.title || document.title) + '\n\n' + (payload.text || '') + '\n' + url;
    }

    function ensureModal() {
        var modal = document.getElementById('cssprep-share-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'cssprep-share-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'cssprep-sm-heading');

        var hasNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
        modal.innerHTML =
            '<div class="cssprep-sm-dialog">' +
                '<div class="cssprep-sm-head">' +
                    '<h3 class="cssprep-sm-title" id="cssprep-sm-heading"><i class="fa-solid fa-share-nodes" style="color:#059669;"></i> <span id="cssprep-sm-title-text">Share Study Resource</span></h3>' +
                    '<button type="button" class="cssprep-sm-close" id="cssprep-sm-close-btn" aria-label="Close share dialog">&times;</button>' +
                '</div>' +
                '<label class="cssprep-sm-toggle" id="cssprep-sm-ans-wrap" style="display:none;">' +
                    '<input type="checkbox" id="cssprep-sm-ans-check" checked> Include verified answer &amp; explanation (uncheck to quiz friends)' +
                '</label>' +
                '<textarea class="cssprep-sm-preview" id="cssprep-sm-preview" aria-label="Share message preview"></textarea>' +
                '<div class="cssprep-sm-grid">' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-wa" data-net="whatsapp"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-tg" data-net="telegram"><i class="fa-brands fa-telegram"></i> Telegram</button>' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-fb" data-net="facebook"><i class="fa-brands fa-facebook"></i> Facebook</button>' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-x" data-net="twitter"><i class="fa-brands fa-x-twitter"></i> X / Twitter</button>' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-li" data-net="linkedin"><i class="fa-brands fa-linkedin"></i> LinkedIn</button>' +
                    '<button type="button" class="cssprep-sm-btn" style="background:#d97706;" data-net="email"><i class="fa-solid fa-envelope"></i> Email</button>' +
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-copy" data-net="copy-text"><i class="fa-regular fa-copy"></i> Copy Text</button>' +
                    '<button type="button" class="cssprep-sm-btn" style="background:#2563eb;" data-net="copy-link"><i class="fa-solid fa-link"></i> Copy Link</button>' +
                    (hasNative ? '<button type="button" class="cssprep-sm-btn cssprep-sb-native" data-net="native"><i class="fa-solid fa-mobile-screen"></i> Device Share</button>' : '') +
                '</div>' +
            '</div>';

        document.body.appendChild(modal);

        function closeModal() {
            modal.classList.remove('open');
        }

        document.getElementById('cssprep-sm-close-btn').addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
        });

        var ansCheck = document.getElementById('cssprep-sm-ans-check');
        ansCheck.addEventListener('change', function () {
            if (!currentSharePayload) return;
            var ta = document.getElementById('cssprep-sm-preview');
            ta.value = buildFormattedText(currentSharePayload, ansCheck.checked);
        });

        modal.querySelectorAll('[data-net]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (!currentSharePayload) return;
                var net = btn.getAttribute('data-net');
                var text = document.getElementById('cssprep-sm-preview').value;
                var url = currentSharePayload.url || getCanonicalUrl();
                var title = currentSharePayload.title || document.title;
                dispatchShare(net, { title: title, text: text, url: url });
            });
        });

        return modal;
    }

    function dispatchShare(net, data) {
        var encUrl = encodeURIComponent(data.url);
        var encText = encodeURIComponent(data.text);
        var encTitle = encodeURIComponent(data.title);

        if (net === 'copy-text') {
            copyText(data.text, 'Copied formatted text to clipboard!');
            return;
        }
        if (net === 'copy-link') {
            copyText(data.url, 'Direct link copied to clipboard!');
            return;
        }
        if (net === 'native' && navigator.share) {
            navigator.share({ title: data.title, text: data.text, url: data.url }).catch(function () {});
            return;
        }
        var shareUrl = '';
        if (net === 'whatsapp') {
            shareUrl = 'https://api.whatsapp.com/send?text=' + encText;
        } else if (net === 'telegram') {
            shareUrl = 'https://t.me/share/url?url=' + encUrl + '&text=' + encText;
        } else if (net === 'facebook') {
            shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '&quote=' + encTitle;
        } else if (net === 'twitter') {
            var shortTweet = data.text.length > 240 ? data.text.slice(0, 237) + '...' : data.text;
            shareUrl = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(shortTweet);
        } else if (net === 'linkedin') {
            shareUrl = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encUrl;
        } else if (net === 'email') {
            shareUrl = 'mailto:?subject=' + encTitle + '&body=' + encText;
        }
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'noopener,noreferrer');
        }
    }

    function openShareModal(payload) {
        currentSharePayload = payload;
        var modal = ensureModal();
        var titleEl = document.getElementById('cssprep-sm-title-text');
        var ansWrap = document.getElementById('cssprep-sm-ans-wrap');
        var ansCheck = document.getElementById('cssprep-sm-ans-check');
        var preview = document.getElementById('cssprep-sm-preview');

        if (payload.kind === 'mcq') {
            titleEl.textContent = 'Share This MCQ';
            var hasAns = Boolean(payload.answer);
            ansWrap.style.display = hasAns ? 'flex' : 'none';
            ansCheck.checked = payload.defaultIncludeAnswer !== undefined ? Boolean(payload.defaultIncludeAnswer) : hasAns;
            preview.value = buildFormattedText(payload, ansCheck.checked);
        } else if (payload.kind === 'fact') {
            titleEl.textContent = 'Share Study Fact';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        } else if (payload.kind === 'score') {
            titleEl.textContent = 'Share Your Score';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        } else {
            titleEl.textContent = 'Share This Page';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        }

        modal.classList.add('open');
        preview.focus();
    }

    // Public API for any page or game script to call directly
    window.CSSPREP_SHARE = {
        open: openShareModal,
        sharePage: function () {
            var metaDesc = document.querySelector('meta[name="description"]');
            openShareModal({
                kind: 'page',
                title: document.title,
                text: metaDesc ? metaDesc.content : ('Study free competitive exam resources on ' + SITE_NAME + '.'),
                url: getCanonicalUrl()
            });
        },
        shareMcq: function (mcqObj) {
            openShareModal(Object.assign({ kind: 'mcq', url: getCanonicalUrl() }, mcqObj));
        },
        shareScore: function (summaryText) {
            openShareModal({
                kind: 'score',
                title: 'My Score on ' + document.title,
                text: summaryText,
                url: getCanonicalUrl()
            });
        }
    };

    // =========================================================================
    // 4. AUTOMATIC MCQ CARD EXTRACTION & SHARE BUTTON ENHANCEMENT
    // =========================================================================
    function extractMcqFromCard(card) {
        var qEl = card.querySelector('.smcq-q, .mcq-question, .isl-q-text, .math-q-text, .paper-q-text, .fia-q-text, .mini-mcq-q, .review-question, .question-text, h3, h2');
        var question = qEl ? cleanText(qEl.textContent) : '';
        if (!question) return null;

        // Extract options
        var optEls = card.querySelectorAll('.smcq-opt, .mcq-opt, .option-btn, .quiz-option, .opt-btn, .option-item, .review-options > div, .isl-opt, .math-opt, li');
        var options = [];
        optEls.forEach(function (el) {
            var t = cleanText(el.textContent);
            if (t && t.length < 220 && options.length < 5) {
                options.push(t);
            }
        });

        // Extract answer & explanation if visible
        var ansEl = card.querySelector('.smcq-ans, .correct-answer, .answer-text, .review-opt-correct, .isl-ans, .math-ans');
        var expEl = card.querySelector('.smcq-exp, .mcq-explanation, .explanation-box, .explanation, .review-explanation');
        var topicEl = card.querySelector('.smcq-topic, .topic-badge, .category-badge, .subject-tag');

        var answer = ansEl ? cleanText(ansEl.textContent) : '';
        var explanation = expEl ? cleanText(expEl.textContent).replace(/^Explanation:\s*/i, '') : '';
        var topic = topicEl ? cleanText(topicEl.textContent) : '';

        // During active quiz (quiz.html .quiz-card), never include spoilers
        var isLiveQuiz = card.classList.contains('quiz-card');

        return {
            kind: 'mcq',
            title: 'MCQ: ' + question.slice(0, 75),
            topic: topic,
            question: question,
            options: options,
            answer: isLiveQuiz ? '' : answer,
            explanation: isLiveQuiz ? '' : explanation,
            defaultIncludeAnswer: !isLiveQuiz && Boolean(answer),
            url: getCanonicalUrl()
        };
    }

    function createItemShareBtn(onClick, compact) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = compact ? 'cssprep-ol-share-btn' : 'cssprep-item-share-btn';
        btn.setAttribute('aria-label', 'Share this item');
        btn.title = 'Share via WhatsApp, Social Media or Copy';
        btn.innerHTML = compact
            ? '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Share';
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            onClick();
        });
        return btn;
    }

    function enhanceMcqCards(root) {
        var scope = root || document;
        var cardSelector = [
            '.smcq-card',
            '.question-card',
            '.mcq-card',
            '.isl-mcq-card',
            '.math-card',
            '.paper-q-card',
            '.fia-q-card',
            '.mini-mcq-card',
            '.review-item',
            '.quiz-card'
        ].join(',');

        scope.querySelectorAll(cardSelector).forEach(function (card) {
            if (card.querySelector('.cssprep-item-share-btn')) return;
            // Skip quiz-card if it has no rendered question yet
            if (card.classList.contains('quiz-card') && !card.querySelector('h2')) return;

            var btn = createItemShareBtn(function () {
                var data = extractMcqFromCard(card);
                if (data) openShareModal(data);
                else window.CSSPREP_SHARE.sharePage();
            }, false);

            var metaTarget = card.querySelector('.smcq-meta, .mcq-meta, .isl-card-meta, .math-card-meta, .question-header, .card-meta, .card-header');
            if (metaTarget) {
                btn.style.marginLeft = 'auto';
                metaTarget.appendChild(btn);
            } else {
                var bar = document.createElement('div');
                bar.style.cssText = 'display:flex; justify-content:flex-end; margin-top:10px;';
                bar.appendChild(btn);
                card.appendChild(bar);
            }
        });

        // Enhance Science One-Liner Cards
        scope.querySelectorAll('.oneliner-card').forEach(function (card) {
            if (card.querySelector('.cssprep-ol-share-btn')) return;
            var btn = createItemShareBtn(function () {
                var q = card.querySelector('.oneliner-q');
                var a = card.querySelector('.oneliner-ans');
                var txt = cleanText((q ? q.textContent + ' — ' : '') + (a ? a.textContent : card.textContent));
                openShareModal({ kind: 'fact', title: 'Science Study Fact', text: txt, url: getCanonicalUrl() });
            }, true);
            var top = card.querySelector('.oneliner-top');
            if (top) top.appendChild(btn);
            else card.appendChild(btn);
        });

        // Enhance Pakistan Studies / GK / Islamic Studies One-Liner list items
        scope.querySelectorAll('.ol-item').forEach(function (li) {
            if (li.querySelector('.cssprep-ol-share-btn')) return;
            var btn = createItemShareBtn(function () {
                var t = li.querySelector('.ol-text');
                var txt = cleanText(t ? t.textContent : li.textContent);
                openShareModal({ kind: 'fact', title: document.title, text: txt, url: getCanonicalUrl() });
            }, true);
            li.appendChild(btn);
        });

        // Enhance Quiz, Daily Challenge & Game Result Action Bars with "Share Score" button
        scope.querySelectorAll('.results-actions, #challengeResultArea .result-kpi-row, .lg-end-actions, .end-actions, .gameover-actions').forEach(function (box) {
            if (box.querySelector('.cssprep-score-share-btn')) return;
            var sBtn = document.createElement('button');
            sBtn.type = 'button';
            sBtn.className = 'cssprep-score-share-btn';
            sBtn.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Share My Score';
            sBtn.addEventListener('click', function () {
                var scoreEl = document.getElementById('finalScore') || document.getElementById('resFinalScore') || document.getElementById('endScore') || document.querySelector('.score-value, .result-score');
                var accEl = document.getElementById('finalPercentage') || document.getElementById('resAccuracy') || document.getElementById('endAccuracy') || document.querySelector('.accuracy-value');
                var scoreStr = scoreEl ? cleanText(scoreEl.textContent) : '';
                var accStr = accEl ? cleanText(accEl.textContent) : '';
                var msg = 'I just scored ' + (scoreStr || 'a new result') +
                    (accStr ? ' (' + accStr + ')' : '') + ' on ' + document.title + '!';
                window.CSSPREP_SHARE.shareScore(msg);
            });
            box.appendChild(sBtn);
        });
    }

    // =========================================================================
    // 5. FLOATING SHARE FAB + INLINE PAGE SHARE BAR FOR ARTICLES, ESSAYS & GAMES
    // =========================================================================
    function initFloatingShareFab() {
        if (document.getElementById('cssprep-share-fab')) return;
        var fab = document.createElement('button');
        fab.id = 'cssprep-share-fab';
        fab.type = 'button';
        fab.setAttribute('aria-label', 'Share this page');
        fab.title = 'Share this page via WhatsApp, Facebook, X, Telegram or Copy Link';
        fab.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i><span>Share</span>';
        fab.addEventListener('click', function () {
            window.CSSPREP_SHARE.sharePage();
        });
        document.body.appendChild(fab);
    }

    function initInlinePageShareBar() {
        if (document.querySelector('.cssprep-page-share-bar')) return;
        // Skip homepage hero & quiz runner to keep them uncluttered
        var file = (window.location.pathname || '').split('/').pop().toLowerCase();
        if (!file || file === 'index.html' || file === 'quiz.html' || file === 'dashboard.html') return;

        var anchor = document.querySelector(
            '.subj-hero-inner, .article-header, .art-header, .essay-header, .hero-content, .about-card h1, .legal-card h1, main h1, article h1'
        );
        if (!anchor) return;

        var bar = document.createElement('div');
        bar.className = 'cssprep-page-share-bar';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'Share this page');

        var hasNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
        bar.innerHTML =
            '<span class="cssprep-share-bar-lbl"><i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Share:</span>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-wa" data-quick="whatsapp"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-fb" data-quick="facebook"><i class="fa-brands fa-facebook"></i> Facebook</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-x" data-quick="twitter"><i class="fa-brands fa-x-twitter"></i> X</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-tg" data-quick="telegram"><i class="fa-brands fa-telegram"></i> Telegram</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-li" data-quick="linkedin"><i class="fa-brands fa-linkedin"></i> LinkedIn</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-copy" data-quick="copy-link"><i class="fa-solid fa-link"></i> Copy Link</button>' +
            (hasNative ? '<button type="button" class="cssprep-sb-pill cssprep-sb-native" data-quick="native"><i class="fa-solid fa-share"></i> More</button>' : '');

        bar.querySelectorAll('[data-quick]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var net = btn.getAttribute('data-quick');
                var url = getCanonicalUrl();
                var title = document.title;
                var metaDesc = document.querySelector('meta[name="description"]');
                var text = title + '\n' + (metaDesc ? metaDesc.content + '\n' : '') + url;
                dispatchShare(net, { title: title, text: text, url: url });
            });
        });

        if (anchor.tagName === 'H1') {
            anchor.insertAdjacentElement('afterend', bar);
        } else {
            anchor.appendChild(bar);
        }
    }

    // Observe dynamically rendered MCQ cards (e.g., pagination, search filters, quiz next question)
    function initDynamicObserver() {
        if (typeof MutationObserver === 'undefined' || !document.body) return;
        var debounceTimer = null;
        var observer = new MutationObserver(function () {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(function () {
                enhanceMcqCards(document);
            }, 180);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function init() {
        injectStyles();
        initFloatingShareFab();
        initInlinePageShareBar();
        enhanceMcqCards(document);
        initDynamicObserver();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
