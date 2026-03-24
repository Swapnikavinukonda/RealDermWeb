/**
 * animations.js
 * Scroll-reveal via IntersectionObserver + stagger effects + nav toggle
 */

// ---- HAMBURGER NAV TOGGLE ----
(function () {
    var toggle = document.getElementById('nav-toggle');
    var links  = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', function () {
            links.classList.toggle('open');
        });
        // Close when a link is clicked
        links.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () { links.classList.remove('open'); });
        });
    }
})();

(function () {
    'use strict';

    /* ---- SCROLL REVEAL ---- */
    const revealEls = document.querySelectorAll('.reveal');

    if (revealEls.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        revealEls.forEach(el => observer.observe(el));
    }

    /* ---- AUTO-TAG REVEAL CLASSES ---- */
    // Disease cards: fade up with stagger
    document.querySelectorAll('.disease-card').forEach(el => {
        el.classList.add('reveal');
    });

    // Detail cards on disease pages
    document.querySelectorAll('.detail-card').forEach(el => {
        el.classList.add('reveal');
    });

    // Step cards on How It Works page
    document.querySelectorAll('.step-card').forEach((el, i) => {
        el.classList.add('reveal');
    });

    // Analysis cards
    document.querySelectorAll('.analysis-card').forEach(el => {
        el.classList.add('reveal');
    });

    // Footer columns
    document.querySelectorAll('.footer-col').forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.1) + 's';
    });

    // Disease section title
    document.querySelectorAll('.disease-section-title, .disease-section-sub').forEach(el => {
        el.classList.add('reveal');
    });

    // Hero stats
    document.querySelectorAll('.stat').forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (0.3 + i * 0.1) + 's';
    });

    // Re-observe everything just added
    document.querySelectorAll('.reveal:not([data-observed])').forEach(el => {
        el.setAttribute('data-observed', '1');
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );
        obs.observe(el);
    });

    /* ---- UPLOAD CARD DRAG HIGHLIGHT ---- */
    const fileInput = document.getElementById('file-input');
    const uploadCard = document.querySelector('.upload-card');
    if (fileInput && uploadCard) {
        uploadCard.addEventListener('dragover', () => {
            uploadCard.style.borderColor = '#38bdf8';
            uploadCard.style.background = 'rgba(56,189,248,0.08)';
        });
        uploadCard.addEventListener('dragleave', () => {
            uploadCard.style.borderColor = '';
            uploadCard.style.background = '';
        });
        uploadCard.addEventListener('drop', () => {
            uploadCard.style.borderColor = '';
            uploadCard.style.background = '';
        });
    }

    /* ---- RESULT VALUES COUNT-UP ANIMATION ---- */
    function animateCount(el, target, suffix, duration) {
        const start = performance.now();
        const startVal = 0;
        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = (startVal + (target - startVal) * eased).toFixed(1) + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    // Hook into the existing fetch response to animate confidence
    const originalFetch = window.fetch;
    window.fetch = function (...args) {
        return originalFetch.apply(this, args).then(async response => {
            const clone = response.clone();
            const data = await clone.json().catch(() => null);

            if (data && data.conf !== undefined) {
                // Let DOM update first
                setTimeout(() => {
                    const confEl = document.getElementById('out-conf');
                    const spreadEl = document.getElementById('out-spread');
                    if (confEl) animateCount(confEl, parseFloat(data.conf), '%', 800);
                    if (spreadEl) {
                        const spreadNum = parseFloat(data.spread);
                        if (!isNaN(spreadNum)) animateCount(spreadEl, spreadNum, '%', 900);
                    }
                }, 100);
            }

            return response;
        });
    };

    /* ---- TYPING CURSOR on Diagnosis ---- */
    const diagEl = document.getElementById('out-diag');
    const originalObserver = new MutationObserver(() => {
        if (diagEl && diagEl.textContent !== '---') {
            diagEl.style.animation = 'none';
            diagEl.offsetHeight; // reflow
            diagEl.style.animation = 'fadeUp 0.5s ease both';
        }
    });
    if (diagEl) originalObserver.observe(diagEl, { childList: true });

    /* ---- SUBTLE PAGE ENTRANCE ---- */
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    window.addEventListener('DOMContentLoaded', () => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
        });
    });
    // Fallback if DOMContentLoaded already fired
    if (document.readyState !== 'loading') {
        requestAnimationFrame(() => { document.body.style.opacity = '1'; });
    }

})();
