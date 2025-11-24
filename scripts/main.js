// CHESS.COM HYPER-FLOW v14.0 (Speed Run Edition)
(function () {
    'use strict';

    const CONFIG = {
        min_depth: 15, // Suffisant pour battre Magnus Carlsen, ultra-rapide
        ponder: true,
        arrow_color: 'rgba(34, 197, 94, 0.95)', // Vert très visible
        arrow_width: 7 // Un peu plus épais pour lecture rapide
    };

    let engine = null;
    let boardEl = null;
    let overlayHost = null;
    let shadowRoot = null;
    let currentFen = "";
    let isEngineReady = false;
    let lastBestMove = "";
    let playerColor = 'auto';
    let detectedColor = 'w';
    let turnColor = 'w';
    let updateTimeout = null;
    let arrowFrameRequest = null; // Pour la fluidité visuelle

    // 1. MOTEUR (Overclocked)
    function initEngine() {
        const possiblePaths = [
            "/bundles/app/js/vendor/jschessengine/stockfish.asm.1abfa10c.js",
            "/bundles/app/js/vendor/jschessengine/stockfish.asm.js",
            "https://www.chess.com/bundles/app/js/vendor/jschessengine/stockfish.asm.1abfa10c.js"
        ];

        const scripts = document.querySelectorAll('script');
        for (let s of scripts) {
            if (s.src && s.src.includes('stockfish') && s.src.includes('.js')) {
                possiblePaths.unshift(s.src);
            }
        }

        for (let path of possiblePaths) {
            try {
                engine = new Worker(path);
                break;
            } catch (e) { continue; }
        }

        if (!engine) return;

        // Paramètres de course
        engine.postMessage('uci');
        engine.postMessage('setoption name Hash value 128'); // Plus de mémoire
        engine.postMessage('setoption name Threads value 8'); // Max performance
        engine.postMessage('setoption name MultiPV value 1');
        engine.postMessage('setoption name Move Overhead value 10'); // Réflexes éclairs
        engine.postMessage('isready');

        engine.onmessage = (e) => {
            if (e.data === 'readyok') {
                isEngineReady = true;
                triggerUpdate();
            } else if (e.data.includes('pv ')) {
                const myColor = (playerColor === 'auto') ? detectedColor : playerColor;

                if (playerColor === 'all' || turnColor === myColor) {
                    const match = e.data.match(/pv\s([a-h][1-8][a-h][1-8])/);
                    if (match && match[1] !== lastBestMove) {
                        lastBestMove = match[1];
                        // Mise à jour fluide via requestAnimationFrame
                        if (!arrowFrameRequest) {
                            arrowFrameRequest = requestAnimationFrame(() => {
                                drawArrow(lastBestMove);
                                arrowFrameRequest = null;
                            });
                        }
                    }
                } else {
                    if (shadowRoot) shadowRoot.innerHTML = '';
                }
            }
        };
    }

    // 2. VISUEL (Optimisé)
    function createOverlay() {
        if (overlayHost && document.contains(overlayHost)) return;
        overlayHost = document.createElement('div');
        overlayHost.className = "ui-layer-interaction";
        Object.assign(overlayHost.style, {
            position: 'absolute', top: '0', left: '0', width: '100%', height: '100%',
            pointerEvents: 'none', zIndex: '9999'
        });
        shadowRoot = overlayHost.attachShadow({ mode: 'closed' });
        if (boardEl) boardEl.appendChild(overlayHost);
    }

    function showNotification(text) {
        const notif = document.createElement('div');
        notif.innerText = text;
        Object.assign(notif.style, {
            position: 'fixed', top: '10px', right: '10px',
            background: 'rgba(0,0,0,0.8)', color: '#0f0', padding: '5px 10px',
            borderRadius: '4px', zIndex: '100000', fontSize: '12px', pointerEvents: 'none',
            fontFamily: 'monospace', fontWeight: 'bold'
        });
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 1500);
    }

    function drawArrow(move) {
        if (!overlayHost) createOverlay();
        shadowRoot.innerHTML = '';

        const fromSq = move.substring(0, 2);
        const toSq = move.substring(2, 4);

        const files = "abcdefgh";
        const f1 = files.indexOf(fromSq[0]) + 1;
        const r1 = fromSq[1];
        const f2 = files.indexOf(toSq[0]) + 1;
        const r2 = toSq[1];

        const getCenter = (f, r, sqName) => {
            let el = boardEl.querySelector(`.square-${f}${r}`);
            if (!el) el = boardEl.querySelector(`.square-${sqName}`);
            if (!el) el = boardEl.querySelector(`[data-square="${sqName}"]`);

            if (el) {
                const rect = el.getBoundingClientRect();
                const boardRect = boardEl.getBoundingClientRect();
                return {
                    x: rect.left - boardRect.left + rect.width / 2,
                    y: rect.top - boardRect.top + rect.height / 2
                };
            }
            return null;
        };

        let start = getCenter(f1, r1, fromSq);
        let end = getCenter(f2, r2, toSq);

        if (!start || !end) {
            const isBlack = (playerColor === 'auto' ? detectedColor === 'b' : playerColor === 'b');
            const rect = boardEl.getBoundingClientRect();
            const w = rect.width / 8;
            const h = rect.height / 8;

            const getMathPos = (fIdx, rIdx) => {
                let x, y;
                if (!isBlack) { // Blanc en bas
                    x = fIdx * w; y = (7 - rIdx) * h;
                } else { // Noir en bas
                    x = (7 - fIdx) * w; y = rIdx * h;
                }
                return { x: x + w / 2, y: y + h / 2 };
            };

            if (!start) start = getMathPos(files.indexOf(fromSq[0]), parseInt(fromSq[1]) - 1);
            if (!end) end = getMathPos(files.indexOf(toSq[0]), parseInt(toSq[1]) - 1);
        }

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        Object.assign(svg.style, { width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 });

        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
        marker.setAttribute("id", "arrowhead");
        marker.setAttribute("markerWidth", "6");
        marker.setAttribute("markerHeight", "4");
        marker.setAttribute("refX", "5");
        marker.setAttribute("refY", "2");
        marker.setAttribute("orient", "auto");

        const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        polygon.setAttribute("points", "0 0, 6 2, 0 4");
        polygon.setAttribute("fill", CONFIG.arrow_color);

        marker.appendChild(polygon);
        defs.appendChild(marker);
        svg.appendChild(defs);

        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", start.x); line.setAttribute("y1", start.y);
        line.setAttribute("x2", end.x); line.setAttribute("y2", end.y);
        line.setAttribute("stroke", CONFIG.arrow_color);
        line.setAttribute("stroke-width", CONFIG.arrow_width);
        line.setAttribute("marker-end", "url(#arrowhead)");
        line.setAttribute("stroke-linecap", "round");
        line.setAttribute("opacity", "1"); // Visibilité maximale

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", start.x); circle.setAttribute("cy", start.y);
        circle.setAttribute("r", "5");
        circle.setAttribute("fill", CONFIG.arrow_color);

        svg.appendChild(line);
        svg.appendChild(circle);
        shadowRoot.appendChild(svg);
    }

    // 3. ANALYSE QUANTIQUE (Rapide)
    function getFen() {
        if (!boardEl) return null;

        const pieces = boardEl.querySelectorAll('.piece');
        let grid = new Array(64).fill(null);

        let whiteY = 0, whiteCount = 0;
        let blackY = 0, blackCount = 0;

        for (let p of pieces) {
            const cls = p.className;
            const m = cls.match(/square-(\d)(\d)/);
            if (!m) continue;
            const col = parseInt(m[1]) - 1;
            const row = parseInt(m[2]) - 1;

            let char = '';
            let isWhite = false;

            if (cls.includes('wp')) { char = 'P'; isWhite = true; }
            else if (cls.includes('bp')) { char = 'p'; isWhite = false; }
            else if (cls.includes('wn')) { char = 'N'; isWhite = true; }
            else if (cls.includes('bn')) { char = 'n'; isWhite = false; }
            else if (cls.includes('wb')) { char = 'B'; isWhite = true; }
            else if (cls.includes('bb')) { char = 'b'; isWhite = false; }
            else if (cls.includes('wr')) { char = 'R'; isWhite = true; }
            else if (cls.includes('br')) { char = 'r'; isWhite = false; }
            else if (cls.includes('wq')) { char = 'Q'; isWhite = true; }
            else if (cls.includes('bq')) { char = 'q'; isWhite = false; }
            else if (cls.includes('wk')) { char = 'K'; isWhite = true; }
            else if (cls.includes('bk')) { char = 'k'; isWhite = false; }

            if (!char) {
                const style = window.getComputedStyle(p);
                const bg = style.backgroundImage;
                if (bg) {
                    if (bg.includes('wp') || bg.includes('w_')) { char = 'P'; isWhite = true; }
                    else if (bg.includes('bp') || bg.includes('b_')) { char = 'p'; isWhite = false; }
                }
            }

            if (char) {
                grid[(7 - row) * 8 + col] = char;
                const rect = p.getBoundingClientRect();
                if (isWhite) { whiteY += rect.top; whiteCount++; }
                else { blackY += rect.top; blackCount++; }
            }
        }

        if (whiteCount > 0 && blackCount > 0) {
            const avgWhite = whiteY / whiteCount;
            const avgBlack = blackY / blackCount;
            detectedColor = (avgWhite > avgBlack) ? 'w' : 'b';
        }

        let fen = "";
        let empty = 0;
        for (let i = 0; i < 64; i++) {
            if (i > 0 && i % 8 === 0) {
                if (empty > 0) { fen += empty; empty = 0; }
                fen += "/";
            }
            const p = grid[i];
            if (!p) empty++;
            else {
                if (empty > 0) { fen += empty; empty = 0; }
                fen += p;
            }
        }
        if (empty > 0) fen += empty;

        let activeColor = 'w';
        const highlights = boardEl.querySelectorAll('.highlight');
        let lastMoveColor = null;

        for (let h of highlights) {
            const m = h.className.match(/square-(\d)(\d)/);
            if (m) {
                const col = parseInt(m[1]) - 1, row = parseInt(m[2]) - 1;
                const piece = grid[(7 - row) * 8 + col];
                if (piece) {
                    if (piece === piece.toUpperCase()) lastMoveColor = 'w';
                    else lastMoveColor = 'b';
                }
            }
        }

        if (lastMoveColor === 'w') activeColor = 'b';
        else if (lastMoveColor === 'b') activeColor = 'w';

        turnColor = activeColor;

        let castling = "";
        if (grid[60] === 'K') { if (grid[63] === 'R') castling += "K"; if (grid[56] === 'R') castling += "Q"; }
        if (grid[4] === 'k') { if (grid[7] === 'r') castling += "k"; if (grid[0] === 'r') castling += "q"; }
        if (castling === "") castling = "-";

        fen += ` ${activeColor} ${castling} - 0 1`;
        return fen;
    }

    function triggerUpdate() {
        if (updateTimeout) clearTimeout(updateTimeout);
        updateTimeout = setTimeout(update, 30); // Réduit à 30ms pour réactivité max
    }

    function update() {
        if (!isEngineReady) return;
        const fen = getFen();
        if (!fen || fen === currentFen) return;
        currentFen = fen;

        const myColor = (playerColor === 'auto') ? detectedColor : playerColor;
        if (playerColor !== 'all' && turnColor !== myColor && shadowRoot) {
            shadowRoot.innerHTML = '';
        }

        engine.postMessage('stop');
        engine.postMessage(`position fen ${fen}`);
        engine.postMessage(`go depth ${CONFIG.min_depth}`);
    }

    window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'w') { playerColor = 'w'; showNotification("FORCE: WHITE"); triggerUpdate(); }
        else if (e.key.toLowerCase() === 'b') { playerColor = 'b'; showNotification("FORCE: BLACK"); triggerUpdate(); }
        else if (e.key.toLowerCase() === 'a') { playerColor = 'auto'; showNotification("MODE: AUTO"); triggerUpdate(); }
        else if (e.key.toLowerCase() === 'u') { playerColor = 'all'; showNotification("MODE: UNIVERSAL"); triggerUpdate(); }
    });

    const initInt = setInterval(() => {
        const board = document.querySelector('wc-chess-board') || document.querySelector('#board-layout-chessboard');
        if (board) {
            clearInterval(initInt);
            boardEl = board;
            initEngine();
            createOverlay();
            const obs = new MutationObserver(() => triggerUpdate());
            obs.observe(boardEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        }
    }, 500);

})();
