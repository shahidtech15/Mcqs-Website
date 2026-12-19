/**
 * CSS Prep Central — Universal Segment Image + Link Share Suite
 * Captures or renders a crisp PNG image of the exact visual segment being shared
 * (Periodic Table, Bohr Element Dossier, Maps, Explorers, Flowcharts, Games, MCQs,
 * One-Liners, Quiz Scores & Job/PhD Cards) and shares the segment image alongside the link
 * via Web Share API Level 2 (files + caption/URL), Clipboard Image Copy, PNG Download,
 * and per-page Open Graph / Twitter segment preview cards.
 */
(function () {
    'use strict';

    if (window.__cssPrepShareInitialized) return;
    var pathLower = (window.location.pathname || '').toLowerCase();
    if (pathLower.indexOf('admin.html') !== -1 || pathLower.indexOf('404.html') !== -1) return;
    window.__cssPrepShareInitialized = true;

    var SITE_NAME = 'CSS Prep Central';
    var BASE_ORIGIN = 'https://www.cssprepcentral.com';
    var HTML2CANVAS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';

    function getPageSlug() {
        var canon = document.querySelector('link[rel="canonical"]');
        var rawPath = '';
        if (canon && canon.href) {
            rawPath = canon.href.split('?')[0].split('#')[0];
        } else {
            rawPath = (window.location.pathname || '').split('?')[0].split('#')[0];
        }
        var file = rawPath.split('/').filter(Boolean).pop() || 'index.html';
        if (file === 'www.cssprepcentral.com' || file === 'cssprepcentral.com') {
            return 'index';
        }
        return file.replace(/\.html$/i, '') || 'index';
    }

    function getCanonicalUrl() {
        var canon = document.querySelector('link[rel="canonical"]');
        if (canon && canon.href) return canon.href;
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            return window.location.href;
        }
        var file = (window.location.pathname || '').split('/').pop() || '';
        return BASE_ORIGIN + '/' + file;
    }

    function getPageOgImageUrl() {
        var slug = getPageSlug();
        var localRel = 'img/og/' + slug + '.png';
        var ogMeta = document.querySelector('meta[property="og:image"]');
        if (ogMeta && ogMeta.content && ogMeta.content.toLowerCase().indexOf('logo.png') === -1) {
            if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
                var idx = ogMeta.content.indexOf('/img/og/');
                if (idx !== -1) {
                    return ogMeta.content.slice(idx);
                }
            }
            return ogMeta.content;
        }
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            return '/' + localRel;
        }
        return BASE_ORIGIN + '/' + localRel;
    }

    function cleanText(str) {
        return String(str || '').replace(/\s+/g, ' ').trim();
    }

    // =========================================================================
    // 1. INJECT COMPACT, THEME-AWARE STYLES
    // =========================================================================
    function injectStyles() {
        if (document.getElementById('cssprep-share-styles')) return;
        var style = document.createElement('style');
        style.id = 'cssprep-share-styles';
        style.textContent = [
            /* Floating Share FAB */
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

            /* Inline Card & Segment Share Buttons */
            '.cssprep-item-share-btn, .cssprep-seg-share-btn {',
            '  display: inline-flex; align-items: center; gap: 6px;',
            '  padding: 5px 11px; border-radius: 999px; font-size: 0.77rem; font-weight: 700;',
            '  background: rgba(16, 185, 129, 0.12); color: #047857;',
            '  border: 1px solid rgba(16, 185, 129, 0.32); cursor: pointer;',
            '  transition: all 0.16s ease; line-height: 1.3; vertical-align: middle;',
            '  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; white-space: nowrap;',
            '}',
            '.cssprep-item-share-btn:hover, .cssprep-seg-share-btn:hover {',
            '  background: #059669; color: #ffffff; border-color: #059669;',
            '}',
            'html.dark-mode .cssprep-item-share-btn, body.dark-mode .cssprep-item-share-btn,',
            'html.dark-mode .cssprep-seg-share-btn, body.dark-mode .cssprep-seg-share-btn {',
            '  background: rgba(52, 211, 153, 0.15); color: #6ee7b7; border-color: rgba(52, 211, 153, 0.35);',
            '}',
            'html.dark-mode .cssprep-item-share-btn:hover, body.dark-mode .cssprep-item-share-btn:hover,',
            'html.dark-mode .cssprep-seg-share-btn:hover, body.dark-mode .cssprep-seg-share-btn:hover {',
            '  background: #10b981; color: #0f172a;',
            '}',
            '.cssprep-seg-toolbar {',
            '  display: flex; align-items: center; justify-content: flex-end; gap: 8px;',
            '  margin: 0 0 8px; padding: 0;',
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
            '.cssprep-sb-img { background: linear-gradient(135deg, #059669, #0284c7); }',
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
            '  background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(5px);',
            '  display: none; align-items: center; justify-content: center; padding: 14px;',
            '  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;',
            '}',
            '#cssprep-share-modal.open { display: flex; }',
            '.cssprep-sm-dialog {',
            '  width: 100%; max-width: 540px; max-height: 92vh; overflow-y: auto;',
            '  background: #ffffff; color: #0f172a; border-radius: 18px;',
            '  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38); border: 1px solid #e2e8f0;',
            '  padding: 20px 20px 18px; position: relative;',
            '}',
            'html.dark-mode .cssprep-sm-dialog, body.dark-mode .cssprep-sm-dialog {',
            '  background: #1e293b; color: #f1f5f9; border-color: #334155;',
            '}',
            '.cssprep-sm-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }',
            '.cssprep-sm-title { margin: 0; font-size: 1.05rem; font-weight: 800; display: flex; align-items: center; gap: 8px; }',
            '.cssprep-sm-close {',
            '  width: 34px; height: 34px; border-radius: 999px; border: 1px solid #cbd5e1;',
            '  background: transparent; color: inherit; cursor: pointer; font-size: 1.1rem;',
            '  display: inline-flex; align-items: center; justify-content: center;',
            '}',
            '.cssprep-sm-close:hover { background: rgba(239,68,68,0.12); color: #ef4444; border-color: #ef4444; }',

            /* Segment Image Preview Card inside Modal */
            '.cssprep-sm-img-card {',
            '  border-radius: 12px; overflow: hidden; border: 1px solid #cbd5e1;',
            '  background: #0b1120; margin-bottom: 10px; position: relative;',
            '}',
            'html.dark-mode .cssprep-sm-img-card, body.dark-mode .cssprep-sm-img-card {',
            '  border-color: #334155;',
            '}',
            '.cssprep-sm-img-wrap {',
            '  width: 100%; max-height: 210px; display: flex; align-items: center; justify-content: center;',
            '  overflow: hidden; background: #0b1120;',
            '}',
            '#cssprep-sm-img-preview {',
            '  width: 100%; height: auto; max-height: 210px; object-fit: contain; display: block;',
            '}',
            '.cssprep-sm-img-badge {',
            '  position: absolute; top: 8px; left: 8px; padding: 3px 9px; border-radius: 999px;',
            '  background: rgba(15, 23, 42, 0.84); color: #38bdf8; font-size: 0.71rem; font-weight: 700;',
            '  border: 1px solid rgba(56, 189, 248, 0.35); pointer-events: none;',
            '}',
            '.cssprep-sm-img-actions {',
            '  display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 12px;',
            '}',
            '.cssprep-sm-primary-img-btn {',
            '  flex: 1 1 190px; display: inline-flex; align-items: center; justify-content: center; gap: 7px;',
            '  padding: 10px 14px; border-radius: 10px; border: none; color: #ffffff;',
            '  background: linear-gradient(135deg, #059669, #0284c7); font-size: 0.86rem; font-weight: 800;',
            '  cursor: pointer; box-shadow: 0 4px 14px rgba(5, 150, 105, 0.3); transition: all 0.15s ease;',
            '}',
            '.cssprep-sm-primary-img-btn:hover { transform: translateY(-1px); opacity: 0.95; }',
            '.cssprep-sm-sec-img-btn {',
            '  flex: 1 1 115px; display: inline-flex; align-items: center; justify-content: center; gap: 6px;',
            '  padding: 9px 11px; border-radius: 10px; border: 1px solid #cbd5e1;',
            '  background: #f1f5f9; color: #0f172a; font-size: 0.8rem; font-weight: 700; cursor: pointer;',
            '  transition: all 0.15s ease;',
            '}',
            'html.dark-mode .cssprep-sm-sec-img-btn, body.dark-mode .cssprep-sm-sec-img-btn {',
            '  background: #0f172a; color: #e2e8f0; border-color: #475569;',
            '}',
            '.cssprep-sm-sec-img-btn:hover { border-color: #059669; color: #059669; }',

            '.cssprep-sm-toggle {',
            '  display: flex; align-items: center; gap: 8px; margin-bottom: 9px;',
            '  font-size: 0.82rem; font-weight: 600; cursor: pointer; user-select: none;',
            '}',
            '.cssprep-sm-preview {',
            '  width: 100%; min-height: 92px; max-height: 170px; resize: vertical;',
            '  padding: 10px 12px; border-radius: 10px; border: 1px solid #cbd5e1;',
            '  background: #f8fafc; color: #0f172a; font-size: 0.82rem; line-height: 1.45;',
            '  font-family: inherit; margin-bottom: 12px; box-sizing: border-box;',
            '}',
            'html.dark-mode .cssprep-sm-preview, body.dark-mode .cssprep-sm-preview {',
            '  background: #0f172a; color: #e2e8f0; border-color: #475569;',
            '}',
            '.cssprep-sm-grid {',
            '  display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 8px;',
            '}',
            '.cssprep-sm-btn {',
            '  display: inline-flex; align-items: center; justify-content: center; gap: 6px;',
            '  padding: 9px 10px; border-radius: 10px; border: none; color: #ffffff;',
            '  font-size: 0.81rem; font-weight: 700; cursor: pointer; text-decoration: none;',
            '  transition: transform 0.15s ease, opacity 0.15s ease;',
            '}',
            '.cssprep-sm-btn:hover { transform: translateY(-1px); opacity: 0.94; }',

            /* Toast */
            '#cssprep-share-toast {',
            '  position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(16px);',
            '  z-index: 1000001; background: #0f172a; color: #ffffff; padding: 10px 18px;',
            '  border-radius: 999px; font-size: 0.85rem; font-weight: 700; max-width: 92vw; text-align: center;',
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
        }, 3200);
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
    // 3. SEGMENT IMAGE GENERATION & LIVE DOM CAPTURE ENGINE
    // =========================================================================
    var html2CanvasPromise = null;
    function loadHtml2Canvas() {
        if (typeof window.html2canvas === 'function') {
            return Promise.resolve(window.html2canvas);
        }
        if (html2CanvasPromise) return html2CanvasPromise;
        html2CanvasPromise = new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            s.src = HTML2CANVAS_CDN;
            s.async = true;
            s.crossOrigin = 'anonymous';
            s.onload = function () {
                if (typeof window.html2canvas === 'function') resolve(window.html2canvas);
                else reject(new Error('html2canvas unavailable'));
            };
            s.onerror = function () {
                html2CanvasPromise = null;
                reject(new Error('Failed to load html2canvas'));
            };
            document.head.appendChild(s);
        });
        return html2CanvasPromise;
    }

    function canvasToBlobAsync(canvas) {
        return new Promise(function (resolve) {
            if (canvas.toBlob) {
                canvas.toBlob(function (blob) {
                    resolve(blob);
                }, 'image/png');
            } else {
                try {
                    var dataUrl = canvas.toDataURL('image/png');
                    var bin = atob(dataUrl.split(',')[1]);
                    var arr = new Uint8Array(bin.length);
                    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
                    resolve(new Blob([arr], { type: 'image/png' }));
                } catch (e) {
                    resolve(null);
                }
            }
        });
    }

    function blobToFile(blob, filename) {
        if (!blob) return null;
        var safeName = (filename || 'cssprep-segment.png').replace(/[^a-zA-Z0-9._-]/g, '-');
        try {
            return new File([blob], safeName, { type: 'image/png', lastModified: Date.now() });
        } catch (e) {
            blob.name = safeName;
            return blob;
        }
    }

    function wrapCanvasLines(ctx, text, maxWidth, maxLines) {
        var words = String(text || '').split(/\s+/).filter(Boolean);
        var lines = [];
        var cur = '';
        for (var i = 0; i < words.length; i++) {
            var test = cur ? (cur + ' ' + words[i]) : words[i];
            if (ctx.measureText(test).width > maxWidth && cur) {
                lines.push(cur);
                cur = words[i];
                if (maxLines && lines.length >= maxLines) {
                    var prev = lines[maxLines - 1];
                    lines[maxLines - 1] = prev.slice(0, Math.max(0, prev.length - 3)) + '...';
                    return lines;
                }
            } else {
                cur = test;
            }
        }
        if (cur) lines.push(cur);
        return maxLines ? lines.slice(0, maxLines) : lines;
    }

    function drawRoundRect(ctx, x, y, w, h, r) {
        var rad = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.arcTo(x + w, y, x + w, y + h, rad);
        ctx.arcTo(x + w, y + h, x, y + h, rad);
        ctx.arcTo(x, y + h, x, y, rad);
        ctx.arcTo(x, y, x + w, y, rad);
        ctx.closePath();
    }

    /**
     * Renders a crisp 1200x630 PNG card on HTML5 Canvas for MCQs, Facts, Scores, or Fallback Cards.
     */
    function renderCanvasCardBlob(payload, includeAnswer) {
        var canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 630;
        var ctx = canvas.getContext('2d');
        if (!ctx) return Promise.resolve(null);

        // Background gradient
        var bg = ctx.createLinearGradient(0, 0, 1200, 630);
        bg.addColorStop(0, '#0b1120');
        bg.addColorStop(1, '#131f3a');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1200, 630);

        // Top accent bar
        var topGrad = ctx.createLinearGradient(0, 0, 1200, 0);
        topGrad.addColorStop(0, '#10b981');
        topGrad.addColorStop(0.5, '#0ea5e9');
        topGrad.addColorStop(1, '#6366f1');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, 0, 1200, 8);

        // Main inner card
        drawRoundRect(ctx, 40, 34, 1120, 514, 20);
        ctx.fillStyle = 'rgba(30, 41, 59, 0.88)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.stroke();

        // Category pill
        var badgeLabel = payload.kind === 'mcq'
            ? ('VERIFIED MCQ' + (payload.topic ? '  •  ' + payload.topic.toUpperCase() : ''))
            : payload.kind === 'fact'
                ? 'HIGH-YIELD STUDY FACT'
                : payload.kind === 'score'
                    ? 'QUIZ SCOREORECARD'
                    : 'INTERACTIVE STUDY SEGMENT';
        if (payload.kind === 'score') badgeLabel = 'QUIZ SCORECARD';

        ctx.font = 'bold 20px Inter, Segoe UI, Arial, sans-serif';
        var pillW = Math.min(980, ctx.measureText(badgeLabel).width + 38);
        drawRoundRect(ctx, 72, 62, pillW, 38, 19);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#6ee7b7';
        ctx.fillText(badgeLabel, 91, 88);

        var urlDisplay = (payload.url || getCanonicalUrl()).replace(/^https?:\/\//i, '');

        if (payload.kind === 'mcq') {
            // Question text
            ctx.fillStyle = '#f8fafc';
            ctx.font = 'bold 31px Inter, Segoe UI, Arial, sans-serif';
            var qLines = wrapCanvasLines(ctx, 'Q. ' + (payload.question || ''), 1050, 3);
            var y = 148;
            qLines.forEach(function (ln) {
                ctx.fillText(ln, 72, y);
                y += 40;
            });

            // 2x2 Options Grid
            var opts = (payload.options || []).slice(0, 4);
            var ansLower = cleanText(payload.answer || '').toLowerCase();
            var gridTop = Math.max(y + 12, 272);
            var boxW = 512;
            var boxH = 74;
            opts.forEach(function (opt, idx) {
                var col = idx % 2;
                var row = Math.floor(idx / 2);
                var bx = 72 + col * (boxW + 28);
                var by = gridTop + row * (boxH + 16);
                var optClean = cleanText(opt);
                var optBody = optClean.replace(/^[A-Da-d][).:\-\s]+/, '').toLowerCase();
                var isCorrect = Boolean(
                    includeAnswer && ansLower && (
                        (optBody && ansLower.indexOf(optBody) !== -1) ||
                        ansLower === optClean.toLowerCase()
                    )
                );

                drawRoundRect(ctx, bx, by, boxW, boxH, 12);
                ctx.fillStyle = isCorrect ? 'rgba(16, 185, 129, 0.24)' : 'rgba(15, 23, 42, 0.72)';
                ctx.fill();
                ctx.lineWidth = isCorrect ? 2.5 : 1.5;
                ctx.strokeStyle = isCorrect ? '#10b981' : 'rgba(148, 163, 184, 0.28)';
                ctx.stroke();

                ctx.font = 'bold 22px Inter, Segoe UI, Arial, sans-serif';
                ctx.fillStyle = isCorrect ? '#6ee7b7' : '#e2e8f0';
                var optLines = wrapCanvasLines(ctx, optClean, boxW - 32, 2);
                if (optLines.length === 1) {
                    ctx.fillText(optLines[0], bx + 16, by + 44);
                } else {
                    ctx.font = 'bold 19px Inter, Segoe UI, Arial, sans-serif';
                    ctx.fillText(optLines[0], bx + 16, by + 31);
                    ctx.fillText(optLines[1], bx + 16, by + 56);
                }
            });

            // Answer or Challenge Footer inside card
            var footY = gridTop + (opts.length > 2 ? 198 : 108);
            ctx.font = 'bold 21px Inter, Segoe UI, Arial, sans-serif';
            if (includeAnswer && payload.answer) {
                ctx.fillStyle = '#34d399';
                var ansLine = wrapCanvasLines(ctx, 'Verified Answer: ' + payload.answer, 1050, 1)[0] || '';
                ctx.fillText(ansLine, 72, Math.min(footY, 520));
            } else {
                ctx.fillStyle = '#38bdf8';
                ctx.fillText('Reply with your answer (A, B, C, or D)!', 72, Math.min(footY, 520));
            }
        } else {
            // Fact / Score / Generic Segment Card
            var heading = payload.title || document.title || SITE_NAME;
            ctx.fillStyle = '#f8fafc';
            ctx.font = 'bold 36px Inter, Segoe UI, Arial, sans-serif';
            var hLines = wrapCanvasLines(ctx, heading, 1050, 2);
            var hy = 158;
            hLines.forEach(function (ln) {
                ctx.fillText(ln, 72, hy);
                hy += 46;
            });

            ctx.fillStyle = '#cbd5e1';
            ctx.font = '500 28px Inter, Segoe UI, Arial, sans-serif';
            var bLines = wrapCanvasLines(ctx, payload.text || '', 1050, 5);
            var by2 = hy + 22;
            bLines.forEach(function (ln) {
                ctx.fillText(ln, 72, by2);
                by2 += 40;
            });
        }

        // Bottom Brand + Link Strip
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 20px Inter, Segoe UI, Arial, sans-serif';
        ctx.fillText(SITE_NAME, 44, 596);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '600 19px Inter, Segoe UI, Arial, sans-serif';
        var shortUrl = urlDisplay.length > 68 ? urlDisplay.slice(0, 65) + '...' : urlDisplay;
        var uw = ctx.measureText(shortUrl).width;
        ctx.fillText(shortUrl, Math.max(260, 1156 - uw), 596);

        return canvasToBlobAsync(canvas);
    }

    /**
     * Frames a captured DOM canvas onto a branded image with a clean title & link footer strip.
     */
    function frameCapturedCanvas(rawCanvas, titleText, urlText) {
        var maxW = 1400;
        var scale = rawCanvas.width > maxW ? (maxW / rawCanvas.width) : 1;
        var contentW = Math.max(640, Math.round(rawCanvas.width * scale));
        var contentH = Math.round(rawCanvas.height * scale);
        // Cap exceedingly tall full-page captures to keep WhatsApp preview crisp
        var maxContentH = Math.round(contentW * 1.15);
        var drawH = Math.min(contentH, maxContentH);
        var srcCropH = Math.round(drawH / scale);

        var pad = 24;
        var footerH = 64;
        var out = document.createElement('canvas');
        out.width = contentW + pad * 2;
        out.height = drawH + pad * 2 + footerH;

        var ctx = out.getContext('2d');
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, out.width, out.height);

        // Top accent line
        var grad = ctx.createLinearGradient(0, 0, out.width, 0);
        grad.addColorStop(0, '#10b981');
        grad.addColorStop(1, '#0284c7');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, out.width, 6);

        // Draw captured DOM segment
        ctx.save();
        drawRoundRect(ctx, pad, pad, contentW, drawH, 12);
        ctx.clip();
        ctx.drawImage(rawCanvas, 0, 0, rawCanvas.width, srcCropH, pad, pad, contentW, drawH);
        ctx.restore();

        // Footer caption & link
        var fy = pad + drawH + 44;
        var cleanTitle = cleanText(titleText || document.title).slice(0, 58);
        var cleanUrl = String(urlText || getCanonicalUrl()).replace(/^https?:\/\//i, '');
        if (cleanUrl.length > 56) cleanUrl = cleanUrl.slice(0, 53) + '...';

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 21px Inter, Segoe UI, Arial, sans-serif';
        ctx.fillText(cleanTitle, pad + 4, fy);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '600 19px Inter, Segoe UI, Arial, sans-serif';
        var urlW = ctx.measureText(cleanUrl).width;
        if (out.width - pad - urlW > pad + ctx.measureText(cleanTitle).width + 30) {
            ctx.fillText(cleanUrl, out.width - pad - urlW, fy);
        }

        return canvasToBlobAsync(out);
    }

    /**
     * Finds the primary interactive/visual segment on the current page (never the navbar logo).
     */
    function findPrimaryVisualSegment() {
        var selectors = [
            '#periodicGrid',
            '.map-canvas-card',
            '#pakistanMapContainer',
            '#map',
            '.map-container',
            '.orrery-layout-grid',
            '.orrery-card',
            '.anatomy-layout-grid',
            '.anatomy-card',
            '.chamber-board-card',
            '.flowchart-stepper',
            '#treeContainer',
            '#ladderStage',
            '.board-panel',
            '.cw-board-card',
            '.ws-board-card',
            '.lg-stage-card',
            '.job-wrap',
            '.phd-wrap',
            '.tab-pane.active',
            '.sim-section-view.active',
            '.essay-body',
            '.article-content',
            'main article',
            'main'
        ];
        for (var i = 0; i < selectors.length; i++) {
            var el = document.querySelector(selectors[i]);
            if (el && el.offsetWidth > 120 && el.offsetHeight > 80) {
                return el;
            }
        }
        return null;
    }

    function fetchOgFallbackBlob(payload) {
        var ogUrl = getPageOgImageUrl();
        return fetch(ogUrl, { cache: 'force-cache' })
            .then(function (res) {
                if (!res.ok) throw new Error('OG image fetch failed');
                return res.blob();
            })
            .catch(function () {
                return renderCanvasCardBlob(payload, true);
            });
    }

    /**
     * Captures a live DOM element via html2canvas (handling horizontal scroll grids like #periodicGrid),
     * falling back cleanly to the page's custom /img/og/<slug>.png segment image.
     */
    function captureDomSegmentBlob(targetEl, payload) {
        if (!targetEl) {
            return fetchOgFallbackBlob(payload);
        }
        return loadHtml2Canvas()
            .then(function (h2c) {
                var fullW = Math.max(targetEl.scrollWidth || 0, targetEl.offsetWidth || 0);
                var fullH = Math.max(targetEl.scrollHeight || 0, targetEl.offsetHeight || 0);
                var isDark = document.documentElement.classList.contains('dark-mode') ||
                    document.body.classList.contains('dark-mode');
                var computedBg = window.getComputedStyle(targetEl).backgroundColor;
                var bgColor = (computedBg && computedBg !== 'rgba(0, 0, 0, 0)' && computedBg !== 'transparent')
                    ? computedBg
                    : (isDark ? '#0b1120' : '#f8fafc');

                return h2c(targetEl, {
                    useCORS: true,
                    allowTaint: false,
                    backgroundColor: bgColor,
                    scale: fullW > 1100 ? 1.35 : 1.75,
                    width: fullW,
                    height: Math.min(fullH, 1600),
                    windowWidth: Math.max(window.innerWidth || 1280, fullW + 64),
                    logging: false,
                    ignoreElements: function (node) {
                        if (!node || !node.classList) return false;
                        return (
                            node.id === 'cssprep-share-modal' ||
                            node.id === 'cssprep-share-fab' ||
                            node.id === 'cookie-consent-banner' ||
                            node.classList.contains('cssprep-item-share-btn') ||
                            node.classList.contains('cssprep-seg-share-btn') ||
                            node.classList.contains('cssprep-page-share-bar')
                        );
                    },
                    onclone: function (clonedDoc) {
                        // Ensure horizontally scrollable wrappers (like Periodic Table) expand fully in clone
                        var wrappers = clonedDoc.querySelectorAll('.table-scroll-wrapper');
                        wrappers.forEach(function (w) {
                            w.style.overflow = 'visible';
                            w.style.width = 'auto';
                        });
                    }
                });
            })
            .then(function (rawCanvas) {
                if (!rawCanvas || rawCanvas.width < 40 || rawCanvas.height < 40) {
                    throw new Error('Empty capture canvas');
                }
                return frameCapturedCanvas(
                    rawCanvas,
                    payload.segmentTitle || payload.title || document.title,
                    payload.url || getCanonicalUrl()
                );
            })
            .catch(function () {
                return fetchOgFallbackBlob(payload);
            });
    }

    // =========================================================================
    // 4. SHARE MODAL ENGINE (WITH LIVE SEGMENT IMAGE PREVIEW & FILE SHARING)
    // =========================================================================
    var currentSharePayload = null;
    var currentImageBlob = null;
    var currentImageFile = null;
    var currentPreviewObjectUrl = null;
    var captureSeq = 0;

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
        var heading = payload.segmentTitle || payload.title || document.title;
        var body = payload.text ? String(payload.text).trim() : '';
        if (body && body.indexOf(url) !== -1) {
            return body.indexOf(heading) === 0 ? body : (heading + '\n\n' + body);
        }
        return heading + '\n\n' + (body ? body + '\n' : '') + url;
    }

    function setPreviewImageFromBlob(blob, filename, statusLabel) {
        if (!blob) return;
        currentImageBlob = blob;
        currentImageFile = blobToFile(blob, filename);
        var imgEl = document.getElementById('cssprep-sm-img-preview');
        var badgeEl = document.getElementById('cssprep-sm-img-badge');
        if (currentPreviewObjectUrl && typeof URL !== 'undefined' && URL.revokeObjectURL) {
            URL.revokeObjectURL(currentPreviewObjectUrl);
            currentPreviewObjectUrl = null;
        }
        if (imgEl && typeof URL !== 'undefined' && URL.createObjectURL) {
            currentPreviewObjectUrl = URL.createObjectURL(blob);
            imgEl.src = currentPreviewObjectUrl;
        }
        if (badgeEl && statusLabel) {
            badgeEl.textContent = statusLabel;
        }
    }

    function refreshSegmentImage(payload, includeAnswer) {
        var seq = ++captureSeq;
        var slug = getPageSlug();
        var segSlug = (payload.segmentSlug || slug) + '.png';
        var imgEl = document.getElementById('cssprep-sm-img-preview');
        var badgeEl = document.getElementById('cssprep-sm-img-badge');

        if (payload.kind === 'mcq' || payload.kind === 'fact' || payload.kind === 'score') {
            if (badgeEl) badgeEl.textContent = 'Segment Card Ready';
            renderCanvasCardBlob(payload, includeAnswer).then(function (blob) {
                if (seq !== captureSeq || !blob) return;
                setPreviewImageFromBlob(blob, slug + '-' + payload.kind + '.png', 'Segment Image Ready');
            });
            return;
        }

        // Immediately show per-page OG segment PNG (0 ms wait, never logo.png) & pre-load fallback blob
        var ogUrl = getPageOgImageUrl();
        if (imgEl) imgEl.src = ogUrl;
        if (badgeEl) badgeEl.textContent = 'Capturing live segment…';

        fetchOgFallbackBlob(payload).then(function (fallbackBlob) {
            if (seq !== captureSeq || currentImageBlob) return;
            if (fallbackBlob) {
                currentImageBlob = fallbackBlob;
                currentImageFile = blobToFile(fallbackBlob, segSlug);
            }
        });

        var targetEl = payload.targetEl || findPrimaryVisualSegment();
        captureDomSegmentBlob(targetEl, payload).then(function (liveBlob) {
            if (seq !== captureSeq || !liveBlob) return;
            setPreviewImageFromBlob(liveBlob, segSlug, 'Live Segment Image Ready');
        });
    }

    function shareImageAndLinkNow() {
        if (!currentSharePayload) return;
        var text = document.getElementById('cssprep-sm-preview').value;
        var title = currentSharePayload.segmentTitle || currentSharePayload.title || document.title;

        // Web Share API Level 2: share actual segment PNG file + text caption containing clickable link
        if (currentImageFile && typeof navigator !== 'undefined' && navigator.share && navigator.canShare) {
            try {
                if (navigator.canShare({ files: [currentImageFile], title: title, text: text })) {
                    navigator.share({
                        files: [currentImageFile],
                        title: title,
                        text: text
                    }).catch(function () {});
                    return;
                }
                if (navigator.canShare({ files: [currentImageFile] })) {
                    copyText(text, 'Caption & link copied — attach with shared image!');
                    navigator.share({
                        files: [currentImageFile],
                        title: title
                    }).catch(function () {});
                    return;
                }
            } catch (e) {}
        }

        // Desktop fallback: copy PNG image directly to clipboard (for Ctrl+V into WhatsApp Web / Telegram / Docs)
        if (currentImageBlob && navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem !== 'undefined') {
            navigator.clipboard.write([
                new ClipboardItem({ 'image/png': currentImageBlob })
            ]).then(function () {
                showToast('Segment image copied! Press Ctrl+V in WhatsApp/Telegram, or use the social buttons below.');
            }).catch(function () {
                downloadSegmentPng();
            });
            return;
        }

        // Final fallback: download the PNG and copy the text+link
        downloadSegmentPng();
        copyText(text, 'Segment PNG saved & link copied to clipboard!');
    }

    function copySegmentPng() {
        if (!currentImageBlob) {
            showToast('Preparing segment image — try again in a moment.');
            return;
        }
        if (navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem !== 'undefined') {
            navigator.clipboard.write([
                new ClipboardItem({ 'image/png': currentImageBlob })
            ]).then(function () {
                showToast('Segment image copied to clipboard! Paste (Ctrl+V) into WhatsApp, Telegram or Docs.');
            }).catch(function () {
                downloadSegmentPng();
            });
        } else {
            downloadSegmentPng();
        }
    }

    function downloadSegmentPng() {
        if (!currentImageBlob) {
            var ogUrl = getPageOgImageUrl();
            window.open(ogUrl, '_blank', 'noopener');
            return;
        }
        var url = URL.createObjectURL(currentImageBlob);
        var a = document.createElement('a');
        a.href = url;
        a.download = (currentImageFile && currentImageFile.name) ? currentImageFile.name : (getPageSlug() + '-segment.png');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 2000);
        showToast('Saved segment PNG image!');
    }

    function ensureModal() {
        var modal = document.getElementById('cssprep-share-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'cssprep-share-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'cssprep-sm-heading');

        modal.innerHTML =
            '<div class="cssprep-sm-dialog">' +
                '<div class="cssprep-sm-head">' +
                    '<h3 class="cssprep-sm-title" id="cssprep-sm-heading"><i class="fa-solid fa-share-nodes" style="color:#059669;"></i> <span id="cssprep-sm-title-text">Share Segment &amp; Link</span></h3>' +
                    '<button type="button" class="cssprep-sm-close" id="cssprep-sm-close-btn" aria-label="Close share dialog">&times;</button>' +
                '</div>' +
                '<div class="cssprep-sm-img-card">' +
                    '<span class="cssprep-sm-img-badge" id="cssprep-sm-img-badge">Segment Image Preview</span>' +
                    '<div class="cssprep-sm-img-wrap">' +
                        '<img id="cssprep-sm-img-preview" alt="Shared segment preview">' +
                    '</div>' +
                '</div>' +
                '<div class="cssprep-sm-img-actions">' +
                    '<button type="button" class="cssprep-sm-primary-img-btn" id="cssprep-sm-share-both"><i class="fa-solid fa-image"></i> Share Image + Link</button>' +
                    '<button type="button" class="cssprep-sm-sec-img-btn" id="cssprep-sm-copy-img"><i class="fa-regular fa-copy"></i> Copy Image</button>' +
                    '<button type="button" class="cssprep-sm-sec-img-btn" id="cssprep-sm-save-img"><i class="fa-solid fa-download"></i> Save PNG</button>' +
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
                    '<button type="button" class="cssprep-sm-btn cssprep-sb-copy" data-net="copy-text"><i class="fa-regular fa-file-lines"></i> Copy Text</button>' +
                    '<button type="button" class="cssprep-sm-btn" style="background:#2563eb;" data-net="copy-link"><i class="fa-solid fa-link"></i> Copy Link</button>' +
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

        document.getElementById('cssprep-sm-share-both').addEventListener('click', shareImageAndLinkNow);
        document.getElementById('cssprep-sm-copy-img').addEventListener('click', copySegmentPng);
        document.getElementById('cssprep-sm-save-img').addEventListener('click', downloadSegmentPng);

        var ansCheck = document.getElementById('cssprep-sm-ans-check');
        ansCheck.addEventListener('change', function () {
            if (!currentSharePayload) return;
            var ta = document.getElementById('cssprep-sm-preview');
            ta.value = buildFormattedText(currentSharePayload, ansCheck.checked);
            if (currentSharePayload.kind === 'mcq') {
                refreshSegmentImage(currentSharePayload, ansCheck.checked);
            }
        });

        modal.querySelectorAll('[data-net]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (!currentSharePayload) return;
                var net = btn.getAttribute('data-net');
                var text = document.getElementById('cssprep-sm-preview').value;
                var url = currentSharePayload.url || getCanonicalUrl();
                var title = currentSharePayload.segmentTitle || currentSharePayload.title || document.title;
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
            copyText(data.text, 'Copied formatted text & link to clipboard!');
            return;
        }
        if (net === 'copy-link') {
            copyText(data.url, 'Direct link copied to clipboard!');
            return;
        }
        if (net === 'native' && navigator.share) {
            if (currentImageFile && navigator.canShare) {
                try {
                    if (navigator.canShare({ files: [currentImageFile], title: data.title, text: data.text })) {
                        navigator.share({ files: [currentImageFile], title: data.title, text: data.text }).catch(function () {});
                        return;
                    }
                } catch (e) {}
            }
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
        currentImageBlob = null;
        currentImageFile = null;

        var modal = ensureModal();
        var titleEl = document.getElementById('cssprep-sm-title-text');
        var ansWrap = document.getElementById('cssprep-sm-ans-wrap');
        var ansCheck = document.getElementById('cssprep-sm-ans-check');
        var preview = document.getElementById('cssprep-sm-preview');

        var includeAns = false;
        if (payload.kind === 'mcq') {
            titleEl.textContent = 'Share This MCQ (Image + Link)';
            var hasAns = Boolean(payload.answer);
            ansWrap.style.display = hasAns ? 'flex' : 'none';
            ansCheck.checked = payload.defaultIncludeAnswer !== undefined ? Boolean(payload.defaultIncludeAnswer) : hasAns;
            includeAns = ansCheck.checked;
            preview.value = buildFormattedText(payload, includeAns);
        } else if (payload.kind === 'fact') {
            titleEl.textContent = 'Share Study Fact (Image + Link)';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        } else if (payload.kind === 'score') {
            titleEl.textContent = 'Share Your Score (Image + Link)';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        } else if (payload.kind === 'segment') {
            titleEl.textContent = payload.modalHeading || 'Share Segment (Image + Link)';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        } else {
            titleEl.textContent = 'Share Page Segment & Link';
            ansWrap.style.display = 'none';
            preview.value = buildFormattedText(payload, false);
        }

        refreshSegmentImage(payload, includeAns);
        modal.classList.add('open');
    }

    // Public API for any page or game script to call directly
    window.CSSPREP_SHARE = {
        open: openShareModal,
        getSegmentOgUrl: getPageOgImageUrl,
        shareSegment: function (targetEl, opts) {
            var options = opts || {};
            var metaDesc = document.querySelector('meta[name="description"]');
            openShareModal({
                kind: 'segment',
                targetEl: targetEl || findPrimaryVisualSegment(),
                segmentTitle: options.title || document.title,
                segmentSlug: options.slug || getPageSlug(),
                modalHeading: options.modalHeading || ('Share ' + (options.label || 'Segment')),
                title: options.title || document.title,
                text: options.text || (metaDesc ? metaDesc.content : ''),
                url: options.url || getCanonicalUrl()
            });
        },
        sharePage: function () {
            var metaDesc = document.querySelector('meta[name="description"]');
            openShareModal({
                kind: 'page',
                targetEl: findPrimaryVisualSegment(),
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
    // 5. AUTOMATIC VISUAL SEGMENT & MCQ CARD SHARE BUTTON ENHANCEMENT
    // =========================================================================
    function createSegmentShareBtn(label, onClick) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cssprep-seg-share-btn';
        btn.setAttribute('aria-label', label);
        btn.title = label + ' as Image + Link';
        btn.innerHTML = '<i class="fa-solid fa-camera" aria-hidden="true"></i> ' + label;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            onClick();
        });
        return btn;
    }

    function enhanceVisualSegments() {
        // 1. Periodic Table 118-Element Grid
        var ptGrid = document.getElementById('periodicGrid');
        var ptWrapper = ptGrid ? (ptGrid.closest('.table-scroll-wrapper') || ptGrid.parentElement) : null;
        if (ptGrid && ptWrapper && !document.getElementById('cssprep-share-pt-grid-btn')) {
            var ptBar = document.createElement('div');
            ptBar.className = 'cssprep-seg-toolbar';
            var ptBtn = createSegmentShareBtn('Share Periodic Table', function () {
                var tempLbl = document.getElementById('tempValueLabel');
                var trendSel = document.getElementById('trendSelect');
                var trendName = (trendSel && trendSel.selectedIndex > 0)
                    ? (' • ' + trendSel.options[trendSel.selectedIndex].text)
                    : '';
                window.CSSPREP_SHARE.shareSegment(ptGrid, {
                    label: 'Periodic Table',
                    slug: 'periodic-table-grid',
                    title: 'Interactive Periodic Table of Elements' + trendName + ' | CSS Prep Central',
                    text: 'Explore all 118 chemical elements, electron shells, trends & CSS/PMS exam hotspots' +
                        (tempLbl ? ' (' + cleanText(tempLbl.textContent) + ')' : '') + '.'
                });
            });
            ptBtn.id = 'cssprep-share-pt-grid-btn';
            ptBar.appendChild(ptBtn);
            ptWrapper.parentNode.insertBefore(ptBar, ptWrapper);
        }

        // 2. Periodic Table Element Dossier & Bohr Orbital Inspector
        var inspector = document.getElementById('inspectorSection');
        if (inspector && !inspector.querySelector('.cssprep-seg-share-btn')) {
            var inspBtnRow = inspector.querySelector('.inspector-btn-row');
            var inspBtn = createSegmentShareBtn('Share Element Card', function () {
                var hTitle = document.getElementById('dossierHeaderTitle');
                var examTxt = document.getElementById('dossierExam');
                var elName = hTitle ? cleanText(hTitle.textContent) : 'Element Dossier';
                window.CSSPREP_SHARE.shareSegment(inspector, {
                    label: 'Element Dossier',
                    slug: 'element-' + elName.split(' ')[0].toLowerCase(),
                    title: elName + ' — Bohr Model & CSS Exam Hotspot',
                    text: examTxt ? cleanText(examTxt.textContent).slice(0, 220) : ''
                });
            });
            if (inspBtnRow) inspBtnRow.appendChild(inspBtn);
        }

        // 3. Periodic Table Side-by-Side Element Comparator
        var comparator = document.getElementById('comparatorSection');
        if (comparator && !comparator.querySelector('.cssprep-seg-share-btn')) {
            var compHead = comparator.querySelector('.section-header');
            var compBtn = createSegmentShareBtn('Share Comparison', function () {
                var thA = document.getElementById('thElementA');
                var thB = document.getElementById('thElementB');
                var pair = (thA && thB) ? (cleanText(thA.textContent) + ' vs ' + cleanText(thB.textContent)) : 'Element Comparison';
                window.CSSPREP_SHARE.shareSegment(comparator, {
                    label: 'Element Comparison',
                    slug: 'element-comparison',
                    title: pair + ' — Periodic Table Comparator',
                    text: 'Side-by-side chemical & physical comparison on CSS Prep Central.'
                });
            });
            if (compHead) compHead.appendChild(compBtn);
        }

        // 4. Interactive Map Suites (.map-canvas-card)
        document.querySelectorAll('.map-canvas-card').forEach(function (mapCard) {
            if (mapCard.querySelector('.cssprep-seg-share-btn')) return;
            var mapActions = mapCard.querySelector('.map-actions, .map-toolbar-strip');
            var mBtn = createSegmentShareBtn('Share Map', function () {
                window.CSSPREP_SHARE.shareSegment(mapCard, {
                    label: 'Map View',
                    slug: getPageSlug() + '-map',
                    title: document.title
                });
            });
            if (mapActions) mapActions.appendChild(mBtn);
        });

        // 5. Science, Law, Economy, History Explorers & Game Boards
        var segmentTargets = [
            { sel: '.orrery-card', label: 'Share Solar System' },
            { sel: '.anatomy-card', label: 'Share Body Diagram' },
            { sel: '.chamber-board-card', label: 'Share UNSC Chamber' },
            { sel: '.flowchart-stepper', label: 'Share CrPC Flowchart' },
            { sel: '#treeContainer', label: 'Share Court Hierarchy' },
            { sel: '.board-panel', label: 'Share Game Board' },
            { sel: '.cw-board-card', label: 'Share Crossword' },
            { sel: '.ws-board-card', label: 'Share Word Search' },
            { sel: '.lg-stage-card', label: 'Share Logo Challenge' },
            { sel: '.job-wrap', label: 'Share Job Card' },
            { sel: '.phd-wrap', label: 'Share PhD Notice' }
        ];
        segmentTargets.forEach(function (cfg) {
            var el = document.querySelector(cfg.sel);
            if (!el || el.querySelector('.cssprep-seg-share-btn')) return;
            if (el.previousElementSibling && el.previousElementSibling.classList && el.previousElementSibling.classList.contains('cssprep-seg-toolbar')) return;
            var headerSlot = el.querySelector('.chamber-card-header, .control-strip, .section-header');
            var btn = createSegmentShareBtn(cfg.label, function () {
                window.CSSPREP_SHARE.shareSegment(el, {
                    label: cfg.label.replace(/^Share\s+/, ''),
                    slug: getPageSlug() + '-segment',
                    title: document.title
                });
            });
            if (headerSlot) {
                headerSlot.appendChild(btn);
            } else if (el.parentNode) {
                var bar = document.createElement('div');
                bar.className = 'cssprep-seg-toolbar';
                bar.appendChild(btn);
                el.parentNode.insertBefore(bar, el);
            }
        });
    }

    function extractMcqFromCard(card) {
        var qEl = card.querySelector('.smcq-q, .mcq-question, .quiz-q-text, .isl-q-text, .math-q-text, .paper-q-text, .fia-q-text, .mini-mcq-q, .review-question, .question-text, h3, h2');
        var question = qEl ? cleanText(qEl.textContent) : '';
        if (!question) return null;

        var optEls = card.querySelectorAll('.smcq-opt, .mcq-opt, .quiz-opt-btn, .option-btn, .quiz-option, .opt-btn, .option-item, .review-options > div, .isl-opt, .math-opt, li');
        var options = [];
        optEls.forEach(function (el) {
            var t = cleanText(el.textContent);
            if (t && t.length < 220 && options.length < 5) {
                options.push(t);
            }
        });

        var ansEl = card.querySelector('.smcq-ans, .correct-answer, .answer-text, .review-opt-correct, .quiz-opt-btn.correct, .isl-ans, .math-ans');
        var expEl = card.querySelector('.smcq-exp, .mcq-explanation, .explanation-box, .explanation, .review-explanation, .quiz-exp-box');
        var topicEl = card.querySelector('.smcq-topic, .topic-badge, .category-badge, .subject-tag, .quiz-q-num');

        var answer = ansEl ? cleanText(ansEl.textContent) : '';
        var explanation = expEl ? cleanText(expEl.textContent).replace(/^Explanation:\s*/i, '') : '';
        var topic = topicEl ? cleanText(topicEl.textContent) : '';

        var isLiveQuizRunner = card.classList.contains('quiz-card') && !card.querySelector('.quiz-q-text');

        return {
            kind: 'mcq',
            title: 'MCQ: ' + question.slice(0, 75),
            topic: topic,
            question: question,
            options: options,
            answer: isLiveQuizRunner ? '' : answer,
            explanation: isLiveQuizRunner ? '' : explanation,
            defaultIncludeAnswer: !isLiveQuizRunner && Boolean(answer),
            url: getCanonicalUrl()
        };
    }

    function createItemShareBtn(onClick, compact) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = compact ? 'cssprep-ol-share-btn' : 'cssprep-item-share-btn';
        btn.setAttribute('aria-label', 'Share this item');
        btn.title = 'Share image card & link via WhatsApp, Social Media or Copy';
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
            if (card.classList.contains('quiz-card') && !card.querySelector('h2, .quiz-q-text')) return;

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
    // 6. FLOATING SHARE FAB + INLINE PAGE SHARE BAR FOR ARTICLES, ESSAYS & GAMES
    // =========================================================================
    function initFloatingShareFab() {
        if (document.getElementById('cssprep-share-fab')) return;
        var fab = document.createElement('button');
        fab.id = 'cssprep-share-fab';
        fab.type = 'button';
        fab.setAttribute('aria-label', 'Share segment image and link');
        fab.title = 'Share segment image & link via WhatsApp, Telegram, Facebook, X or Copy';
        fab.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i><span>Share</span>';
        fab.addEventListener('click', function () {
            window.CSSPREP_SHARE.sharePage();
        });
        document.body.appendChild(fab);
    }

    function initInlinePageShareBar() {
        if (document.querySelector('.cssprep-page-share-bar')) return;
        var file = (window.location.pathname || '').split('/').pop().toLowerCase();
        if (!file || file === 'index.html' || file === 'quiz.html' || file === 'dashboard.html') return;

        var anchor = document.querySelector(
            '.subj-hero-inner, .article-header, .art-header, .essay-header, .hero-inner, .hero-content, .about-card h1, .legal-card h1, main h1, article h1'
        );
        if (!anchor) return;

        var bar = document.createElement('div');
        bar.className = 'cssprep-page-share-bar';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'Share this segment and link');

        bar.innerHTML =
            '<span class="cssprep-share-bar-lbl"><i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Share:</span>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-img" data-quick="image-modal"><i class="fa-solid fa-image"></i> Image + Link</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-wa" data-quick="whatsapp"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-tg" data-quick="telegram"><i class="fa-brands fa-telegram"></i> Telegram</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-fb" data-quick="facebook"><i class="fa-brands fa-facebook"></i> Facebook</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-x" data-quick="twitter"><i class="fa-brands fa-x-twitter"></i> X</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-li" data-quick="linkedin"><i class="fa-brands fa-linkedin"></i> LinkedIn</button>' +
            '<button type="button" class="cssprep-sb-pill cssprep-sb-copy" data-quick="copy-link"><i class="fa-solid fa-link"></i> Copy Link</button>';

        bar.querySelectorAll('[data-quick]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var net = btn.getAttribute('data-quick');
                if (net === 'image-modal') {
                    window.CSSPREP_SHARE.sharePage();
                    return;
                }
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

    function initDynamicObserver() {
        if (typeof MutationObserver === 'undefined' || !document.body) return;
        var debounceTimer = null;
        var observer = new MutationObserver(function () {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(function () {
                enhanceMcqCards(document);
                enhanceVisualSegments();
            }, 180);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function init() {
        injectStyles();
        initFloatingShareFab();
        initInlinePageShareBar();
        enhanceVisualSegments();
        enhanceMcqCards(document);
        initDynamicObserver();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
