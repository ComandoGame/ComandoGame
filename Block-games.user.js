// ==UserScript==
// @name         Bloqueador de Sites de Jogos
// @namespace    http://tampermonkey.net/
// @version      5.3.0
// @description  Bloqueia sites de jogos com interface profissional, allowlist configurável e página totalmente inutilizável
// @author       Profissional
// @match        *://*/*
// @grant        none
// @run-at       document-start
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/ComandoGame/ComandoGame/refs/heads/ComandoGame/Block-games.user.js
// @downloadURL  https://raw.githubusercontent.com/ComandoGame/ComandoGame/refs/heads/ComandoGame/Block-games.user.js
// ==/UserScript==

(function() {
    'use strict';

    // ============================================================
    // CONFIGURAÇÃO
    // ============================================================
    const CONFIG = {
        debug: false,
        reInjectInterval: 800,
        blockIframes: true,
        pauseMedia: true,
        showAttempts: true,
        backButton: true,
        keyboardShortcut: true
    };

    // ============================================================
    // ALLOWLIST — PRIORIDADE MÁXIMA (nunca bloqueados)
    // ============================================================
    const ALLOWED_DOMAINS = [
        'krunker.io',
        'deeeep.io',
        'evowars.io',
        'itch.io',
        'gamejolt.com'
    ];

    // ============================================================
    // BLOCKLIST (v5.3)
    // ============================================================
    const BLOCKED_DOMAINS = [
        // Portais populares
        'poki.com', 'poki.hu', 'poki.co.com', 'poki.ee', 'poki.games',
        'poki-games.ae', 'poki-games.net',
        'crazygames.com', 'coolmathgames.com', 'coolmath-games.com',
        'addictinggames.com', 'miniclip.com', 'agame.com', 'y8.com',
        'kongregate.com', 'newgrounds.com', 'armorgames.com', 'gamesfreak.net',
        'gamesgames.com', 'kizi.com', 'friv.com', 'mousebreaker.com',
        'notdoppler.com', 'silvergames.com', 'lagged.com', 'iogames.space',
        'girlsgogames.com', 'nitrome.com', 'bigfishgames.com', 'maxgames.com',
        'playretrogames.com', 'playclassic.games', 'primarygames.com',
        'freeonlinegames.com', 'puzzlegames.com', 'andkon.com', 'games.co.uk',
        'twoplayergames.org', 'gamesbutler.com', 'bgames.com', 'ottergames.org',
        'games.codemeoww.com', '2playergames.org', 'kbhgames.com',
        'miniplay.com', 'plays.org', 'arcadelab.ai', 'elunvi.fun',
        'foundplay.io', 'gartic.com.br', 'gartic.com',

        // Espelhos regionais Poki
        'poki.at', 'poki.be', 'poki.bg', 'poki.by', 'poki.ch', 'poki.cn',
        'poki.co.il', 'poki.com.br', 'poki.cz', 'poki.de', 'poki.dk',
        'poki.fi', 'poki.gr', 'poki.it', 'poki.jp', 'poki.nl', 'poki.no',
        'poki.pl', 'poki.pt', 'poki.ro', 'poki.se',
        '1001oyun.com', 'hrajhry.sk', 'jeuxjeuxjeux.ch', 'jeuxjeuxjeux.fr',
        'megajatek.hu', 'paisdelosjuegos.cl', 'paisdelosjuegos.co.ve',
        'paisdelosjuegos.com.ar', 'paisdelosjuegos.com.co',
        'paisdelosjuegos.com.do', 'paisdelosjuegos.com.ec',
        'paisdelosjuegos.com.mx', 'paisdelosjuegos.com.pa',
        'paisdelosjuegos.com.pe', 'paisdelosjuegos.com.uy',
        'paisdelosjuegos.cr', 'paisdelosjuegos.es', 'trochoi.net',

        // Unblocked games
        'unblockedgames66.com', 'unblockedgames77.com', 'unblockedgames24h.com',
        'unblockedgames666.com', 'unblockedgamespod.com', 'unblockedgames76.io',
        'unblockedgames333.com', 'hoodamath.com', 'funblockedgames.com',
        'mills-eagles.com', 'classroom6x.com', '66ez.com',
        'unblockedgames66.school', 'classroom15x.net', 'classroom20x.net',
        'classroom10x.io', 'classroomunblockedgames.com', 'ezclasswork.com',
        'pizzaedition.top', 'pizzaeditiongames.io', 'ubg98.io',
        'unblocked-games.live', 'ubg911.net', 'catclass.net',
        'nexus-unblocked.lol', 'bestspark.org', 'classroom70x.com',
        'classroom60x.com', 'ubggames.com', 'duckmath.org',
        'unblocked76.github.io', 'task4z.github.io', 'pgis.x10.mx',

        // Jogos .io (comer bolinhas / absorver / crescer)
        'agar.io', 'agar.im', 'gota.io', 'tricksplit.io', 'senpa.io',
        'glob.io', 'limax.io', 'cyborg.io', 'starpit.io',
        'mope.io', 'hole.io', 'paper-io.com', 'hexar.io', 'boas.io',
        'evoworld.io', 'narwhal.io', 'mope.io',
        'slither.io', 'diep.io', 'surviv.io', 'moomoo.io',
        'krunker.io', 'skribbl.io', 'shellshock.io', 'zombs.io',
        'starve.io', 'wings.io', 'gats.io', 'splix.io', 'powerline.io',
        'wormate.io', 'deeeep.io', 'wilds.io',
        'bloxd.io', 'bonk.io', 'ev.io', 'stabfish.io',
        'buildroyale.io', 'zombsroyale.io', '1v1.lol', 'venge.io',
        'shellshockers.com', 'soccergames.io', 'basketballlegends.io',
        'blobgame.io', 'blob.io', 'gartic.io', 'evowars.io',

        // Flash archives
        'bluemaxima.org', 'flasharch.com', 'flashgames247.com',
        'arcadeprehistoric.com',

        // Educacionais (disfarce)
        'mathplayground.com', 'funbrain.com', 'coolmath.com', 'coolmath4kids.com',

        // CDNs de incorporação
        'gamedistribution.com', 'gamemonetize.com', 'gamepix.com', 'famobi.com',

        // Nuvem / UGC (itch.io e gamejolt.com na allowlist)
        'now.gg', 'roblox.com', 'chess.com', 'lichess.org', 'scratch.mit.edu'
    ];

    // ============================================================
    // ESTADO
    // ============================================================
    let attempts = 0;

    // ============================================================
    // LOG
    // ============================================================
    function log() {
        if (!CONFIG.debug) return;
        console.log.apply(console, ['[Bloqueador]'].concat(Array.prototype.slice.call(arguments)));
    }

    // ============================================================
    // VERIFICAÇÕES
    // ============================================================
    function matchesDomain(hostname, domain) {
        return hostname === domain || hostname.endsWith('.' + domain);
    }

    function isAllowed() {
        const hostname = window.location.hostname.toLowerCase();
        for (let i = 0; i < ALLOWED_DOMAINS.length; i++) {
            if (matchesDomain(hostname, ALLOWED_DOMAINS[i])) {
                log('PERMITIDO:', ALLOWED_DOMAINS[i], '→', hostname);
                return true;
            }
        }
        return false;
    }

    function isBlocked() {
        const hostname = window.location.hostname.toLowerCase();
        const fullUrl = window.location.href.toLowerCase();
        for (let i = 0; i < BLOCKED_DOMAINS.length; i++) {
            const domain = BLOCKED_DOMAINS[i];
            if (matchesDomain(hostname, domain)) {
                log('Bloqueado (hostname):', domain);
                return true;
            }
            if (fullUrl.indexOf(domain) !== -1) {
                log('Bloqueado (URL):', domain);
                return true;
            }
        }
        return false;
    }

    // ============================================================
    // SVG DO ÍCONE (escudo com controle)
    // ============================================================
    function shieldSVG() {
        return `
        <svg class="gb-icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="gbGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#a78bfa"/>
                    <stop offset="100%" stop-color="#7c3aed"/>
                </linearGradient>
                <filter id="gbGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <path d="M32 4 L56 14 V32 C56 46 45 56 32 60 C19 56 8 46 8 32 V14 Z"
                  fill="url(#gbGrad)" opacity="0.18" stroke="url(#gbGrad)" stroke-width="2"/>
            <path d="M32 10 L50 17 V32 C50 43 42 51 32 54 C22 51 14 43 14 32 V17 Z"
                  fill="url(#gbGrad)" opacity="0.35"/>
            <rect x="22" y="26" width="20" height="12" rx="6" fill="#0f0c29" stroke="url(#gbGrad)" stroke-width="1.5"/>
            <circle cx="27" cy="32" r="2" fill="#a78bfa"/>
            <circle cx="37" cy="32" r="2" fill="#a78bfa"/>
            <path d="M32 38 L32 42" stroke="url(#gbGrad)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="32" cy="32" r="1.5" fill="#7c3aed" filter="url(#gbGlow)"/>
        </svg>`;
    }

    // ============================================================
    // TELA DE BLOQUEIO PROFISSIONAL
    // ============================================================
    function injectBlockScreen() {
        if (document.getElementById('gb-overlay')) return;

        if (window.top !== window.self) {
            if (CONFIG.blockIframes) injectSimpleIframeBlock();
            return;
        }

        attempts++;
        const domain = window.location.hostname;

        const overlay = document.createElement('div');
        overlay.id = 'gb-overlay';
        overlay.setAttribute('role', 'alertdialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'gb-title');

        overlay.innerHTML = `
            <style>
                #gb-overlay {
                    position: fixed;
                    inset: 0;
                    width: 100vw;
                    height: 100vh;
                    z-index: 2147483647;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    box-sizing: border-box;
                    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', sans-serif;
                    color: #fff;
                    background:
                        radial-gradient(1200px 600px at 20% 10%, rgba(124, 58, 237, 0.25), transparent 60%),
                        radial-gradient(1000px 500px at 80% 90%, rgba(56, 189, 248, 0.18), transparent 60%),
                        linear-gradient(135deg, #0b0a1f 0%, #1a1638 50%, #0e0c24 100%);
                    animation: gbFadeIn 0.35s ease-out;
                    -webkit-font-smoothing: antialiased;
                }
                @keyframes gbFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes gbSlideUp {
                    from { opacity: 0; transform: translateY(16px) scale(0.98); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes gbGlowPulse {
                    0%, 100% { filter: drop-shadow(0 0 6px rgba(167, 139, 250, 0.4)); }
                    50% { filter: drop-shadow(0 0 14px rgba(167, 139, 250, 0.7)); }
                }
                #gb-overlay .gb-card {
                    position: relative;
                    width: 100%;
                    max-width: 560px;
                    background: rgba(20, 18, 40, 0.72);
                    backdrop-filter: blur(24px) saturate(140%);
                    -webkit-backdrop-filter: blur(24px) saturate(140%);
                    border: 1px solid rgba(167, 139, 250, 0.22);
                    border-radius: 24px;
                    padding: 48px 44px 36px;
                    box-sizing: border-box;
                    text-align: center;
                    box-shadow:
                        0 30px 80px rgba(0, 0, 0, 0.6),
                        0 0 0 1px rgba(255, 255, 255, 0.04) inset,
                        0 1px 0 rgba(255, 255, 255, 0.08) inset;
                    animation: gbSlideUp 0.45s cubic-bezier(0.22, 1, 0.36, 1);
                }
                #gb-overlay .gb-card::before {
                    content: '';
                    position: absolute;
                    inset: -1px;
                    border-radius: 24px;
                    padding: 1px;
                    background: linear-gradient(135deg, rgba(167,139,250,0.5), rgba(56,189,248,0.25), transparent 70%);
                    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                }
                #gb-overlay .gb-icon {
                    width: 88px;
                    height: 88px;
                    margin: 0 auto 20px;
                    display: block;
                    animation: gbGlowPulse 2.4s ease-in-out infinite;
                }
                #gb-overlay .gb-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #c4b5fd;
                    background: rgba(167, 139, 250, 0.12);
                    border: 1px solid rgba(167, 139, 250, 0.3);
                    padding: 6px 14px;
                    border-radius: 999px;
                    margin-bottom: 20px;
                }
                #gb-overlay .gb-badge::before {
                    content: '';
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #a78bfa;
                    box-shadow: 0 0 8px #a78bfa;
                }
                #gb-overlay h1 {
                    font-size: 30px;
                    font-weight: 800;
                    letter-spacing: -0.02em;
                    margin: 0 0 12px;
                    background: linear-gradient(90deg, #ffffff, #c4b5fd);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                #gb-overlay .gb-subtitle {
                    font-size: 16px;
                    line-height: 1.6;
                    color: rgba(255, 255, 255, 0.72);
                    margin: 0 0 24px;
                }
                #gb-overlay .gb-domain {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    font-family: 'JetBrains Mono', 'Courier New', monospace;
                    font-size: 14px;
                    color: #e9d5ff;
                    background: rgba(15, 12, 41, 0.7);
                    border: 1px solid rgba(167, 139, 250, 0.25);
                    padding: 10px 18px;
                    border-radius: 12px;
                    margin-bottom: 28px;
                    word-break: break-all;
                    max-width: 100%;
                }
                #gb-overlay .gb-domain::before {
                    content: '🔒';
                    font-size: 14px;
                }
                #gb-overlay .gb-actions {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                #gb-overlay .gb-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    font-family: inherit;
                    font-size: 15px;
                    font-weight: 600;
                    padding: 13px 26px;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
                    border: 1px solid rgba(255, 255, 255, 0.14);
                    background: rgba(255, 255, 255, 0.06);
                    color: #fff;
                    outline: none;
                }
                #gb-overlay .gb-btn:hover {
                    background: rgba(255, 255, 255, 0.12);
                    transform: translateY(-1px);
                }
                #gb-overlay .gb-btn:active { transform: translateY(0); }
                #gb-overlay .gb-btn:focus-visible {
                    box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.5);
                }
                #gb-overlay .gb-btn-primary {
                    background: linear-gradient(135deg, #7c3aed, #6d28d9);
                    border-color: rgba(167, 139, 250, 0.5);
                    box-shadow: 0 8px 24px rgba(124, 58, 237, 0.35);
                }
                #gb-overlay .gb-btn-primary:hover {
                    background: linear-gradient(135deg, #8b5cf6, #7c3aed);
                    box-shadow: 0 10px 30px rgba(124, 58, 237, 0.5);
                }
                #gb-overlay .gb-meta {
                    margin-top: 28px;
                    padding-top: 20px;
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.4);
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                #gb-overlay .gb-kbd {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px;
                    padding: 2px 6px;
                    border-radius: 5px;
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    color: rgba(255, 255, 255, 0.7);
                }
                @media (max-width: 520px) {
                    #gb-overlay .gb-card { padding: 36px 24px 28px; border-radius: 20px; }
                    #gb-overlay h1 { font-size: 24px; }
                    #gb-overlay .gb-icon { width: 68px; height: 68px; }
                    #gb-overlay .gb-actions { flex-direction: column; }
                    #gb-overlay .gb-btn { width: 100%; }
                }
                @media (prefers-reduced-motion: reduce) {
                    #gb-overlay, #gb-overlay .gb-card, #gb-overlay .gb-icon { animation: none !important; }
                }
            </style>

            <div class="gb-card">
                ${shieldSVG()}
                <span class="gb-badge">Acesso Restrito</span>
                <h1 id="gb-title">Site Bloqueado</h1>
                <p class="gb-subtitle">
                    Esta página pertence a um domínio de jogos e foi desativada para evitar distrações.
                </p>
                <div class="gb-domain">${domain}</div>
                <div class="gb-actions">
                    ${CONFIG.backButton ? '<button class="gb-btn gb-btn-primary" id="gb-back-btn">← Voltar</button>' : ''}
                </div>
                <div class="gb-meta">
                    <span>Bloqueador de Jogos • v5.3</span>
                    ${CONFIG.showAttempts ? `<span>Tentativas: <strong>${attempts}</strong></span>` : ''}
                    ${CONFIG.keyboardShortcut ? '<span><span class="gb-kbd">Esc</span> para voltar</span>' : ''}
                </div>
            </div>
        `;

        document.documentElement.appendChild(overlay);

        // Botão voltar
        const backBtn = document.getElementById('gb-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                history.back();
            });
        }

        // Atalho Esc → voltar
        if (CONFIG.keyboardShortcut) {
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    history.back();
                }
            }, true);
        }

        // ============================================================
        // INUTILIZAR A PÁGINA
        // ============================================================
        const style = document.createElement('style');
        style.id = 'gb-lock-style';
        style.textContent = `
            html, body {
                overflow: hidden !important;
                pointer-events: none !important;
                user-select: none !important;
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
            }
            #gb-overlay, #gb-overlay * {
                pointer-events: auto !important;
                user-select: none !important;
            }
        `;
        (document.head || document.documentElement).appendChild(style);

        // Bloqueia teclado (exceto Esc, tratado acima)
        ['keydown', 'keypress', 'keyup'].forEach(function(evt) {
            document.addEventListener(evt, function(e) {
                if (e.key === 'Escape') return;
                e.preventDefault();
                e.stopPropagation();
                return false;
            }, true);
        });

        // Bloqueia mouse fora do overlay
        ['mousedown', 'click', 'dblclick', 'auxclick'].forEach(function(evt) {
            document.addEventListener(evt, function(e) {
                if (!e.target.closest || !e.target.closest('#gb-overlay')) {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                }
            }, true);
        });

        // Bloqueia scroll
        document.addEventListener('scroll', function(e) {
            e.preventDefault();
            try { window.scrollTo(0, 0); } catch (err) {}
        }, true);
        document.addEventListener('wheel', function(e) {
            e.preventDefault();
            return false;
        }, { passive: false, capture: true });

        // Bloqueia contextmenu, selectstart, dragstart
        ['contextmenu', 'selectstart', 'dragstart'].forEach(function(evt) {
            document.addEventListener(evt, function(e) {
                e.preventDefault();
                return false;
            }, true);
        });

        // Pausa mídia
        if (CONFIG.pauseMedia) {
            try {
                document.querySelectorAll('video, audio').forEach(function(el) {
                    el.pause();
                    el.muted = true;
                });
            } catch (err) {}
        }

        // Remove foco
        try {
            if (document.activeElement && document.activeElement.blur) {
                document.activeElement.blur();
            }
        } catch (err) {}

        // Persistência: MutationObserver + fallback
        const observer = new MutationObserver(function() {
            if (!document.getElementById('gb-overlay')) {
                log('Overlay removido — reinjetando');
                injectBlockScreen();
            }
        });
        if (document.documentElement) {
            observer.observe(document.documentElement, { childList: true, subtree: false });
        }
        setInterval(function() {
            if (!document.getElementById('gb-overlay')) {
                log('Fallback: reinjetando overlay');
                injectBlockScreen();
            }
        }, CONFIG.reInjectInterval);
    }

    // ============================================================
    // BLOQUEIO SIMPLIFICADO PARA IFRAMES
    // ============================================================
    function injectSimpleIframeBlock() {
        if (document.getElementById('gb-iframe-block')) return;
        const div = document.createElement('div');
        div.id = 'gb-iframe-block';
        div.style.cssText = 'position:fixed;inset:0;background:#0b0a1f;color:#c4b5fd;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;font-size:15px;font-weight:600;z-index:2147483647;text-align:center;padding:20px;';
        div.textContent = 'Conteúdo de jogo bloqueado';
        document.documentElement.appendChild(div);
    }

    // ============================================================
    // EXECUÇÃO PRINCIPAL
    // ============================================================
    if (isAllowed()) {
        log('Allowlist — execução normal:', window.location.hostname);
    } else if (isBlocked()) {
        log('Bloqueado:', window.location.hostname);
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', injectBlockScreen);
        } else {
            injectBlockScreen();
        }
        try { injectBlockScreen(); } catch (err) {}
    }

})();