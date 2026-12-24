
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// =====================================
// 1. GAME CONFIGURATION
// =====================================

const START_FEN =
    "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

const PIECES = {
    K: "♔", Q: "♕", R: "♖",
    B: "♗", N: "♘", P: "♙",
    k: "♚", q: "♛", r: "♜",
    b: "♝", n: "♞", p: "♟",
    ".": "·"
};

const KNIGHT = [-33, -31, -18, -14, 14, 18, 31, 33];
const BISHOP = [-17, -15, 15, 17];
const ROOK = [-16, -1, 1, 16];
const KING = [-17, -16, -15, -1, 1, 15, 16, 17];

const inside = i => i >= 0 && i < 128 && !(i & 0x88);

const color = p =>
    p === "." ? 0 : p === p.toUpperCase() ? 1 : -1;

const square = i =>
    "abcdefgh"[i & 7] + (8 - (i >> 4));

const index = s =>
    (8 - Number(s[1])) * 16 + "abcdefgh".indexOf(s[0]);

// =====================================
// 2. INITIALIZE BOARD FROM FEN
// =====================================

function loadPosition(fen) {
    const parts = fen.split(/\s+/);
    const board = Array(128).fill(".");

    parts[0].split("/").forEach((row, r) => {
        let c = 0;

        for (const ch of row) {
            if (/\d/.test(ch)) {
                c += Number(ch);
            } else {
                board[r * 16 + c] = ch;
                c++;
            }
        }
    });

    return {
        board,
        turn: parts[1] === "w" ? 1 : -1,
        castle: parts[2],
        ep: parts[3] === "-" ? -1 : index(parts[3]),
        half: Number(parts[4]),
        full: Number(parts[5])
    };
}

let state = loadPosition(START_FEN);
let history = [];
let movesHistory = [];

// =====================================
// 3. DISPLAY CHESSBOARD
// =====================================

function display() {
    console.clear();

    console.log("\n       JAVASCRIPT CHESS\n");

    for (let r = 0; r < 8; r++) {
        let line = ` ${8 - r}   `;

        for (let c = 0; c < 8; c++) {
            const i = r * 16 + c;
            const p = state.board[i];

            line += PIECES[p] + " ";
        }

        console.log(line);
    }

    console.log("\n     a b c d e f g h\n");

    console.log(
        "Turn:", state.turn === 1 ? "WHITE" : "BLACK"
    );

    console.log(
        "Move:", state.full
    );

    console.log(
        "History:", movesHistory.join(" ") || "None"
    );

    console.log("\nCommands:");
    console.log("e2e4       Move a piece");
    console.log("e7e8q      Promote to queen");
    console.log("undo       Undo last move");
    console.log("moves      Show legal moves");
    console.log("restart    Restart game");
    console.log("quit       Exit game\n");
}

// =====================================
// 4. CHECK IF A SQUARE IS ATTACKED
// =====================================

function attacked(s, target, by) {
    const b = s.board;

    for (let f = 0; f < 128; f++) {
        if (!inside(f) || color(b[f]) !== by) continue;

        const p = b[f].toLowerCase();

        if (p === "p") {
            if (
                target === f - 16 * by - 1 ||
                target === f - 16 * by + 1
            ) return true;

            continue;
        }

        const directions =
            p === "n" ? KNIGHT :
                p === "b" ? BISHOP :
                    p === "r" ? ROOK :
                        p === "q" ? [...BISHOP, ...ROOK] :
                            KING;

        for (const d of directions) {
            for (
                let t = f + d;
                inside(t);
                t += d
            ) {
                if (t === target) return true;

                if (b[t] !== "." || p === "n" || p === "k")
                    break;
            }
        }
    }

    return false;
}

// =====================================
// 5. CHECK DETECTION
// =====================================

function inCheck(s, player = s.turn) {
    const king = s.board.indexOf(
        player === 1 ? "K" : "k"
    );

    return attacked(s, king, -player);
}

// =====================================
// 6. APPLY A MOVE
// =====================================

function applyMove(s, m) {
    const [from, to, promotion, flag] = m;

    const b = s.board.slice();
    const piece = b[from];
    const captured = b[to];

    let castle = s.castle
        .replace(piece === "K" ? /K|Q/g : /$^/, "")
        .replace(piece === "k" ? /k|q/g : /$^/, "");

    const rookRights = {
        119: "K", 112: "Q",
        7: "k", 0: "q"
    };

    if (piece.toLowerCase() === "r")
        castle = castle.replace(rookRights[from], "");

    if (captured.toLowerCase() === "r")
        castle = castle.replace(rookRights[to], "");

    b[from] = ".";

    b[to] = promotion
        ? s.turn === 1
            ? promotion.toUpperCase()
            : promotion
        : piece;

    if (flag === "ep") {
        b[to + 16 * s.turn] = ".";
    }

    if (flag === "castle") {
        const rf = to > from ? from + 3 : from - 4;
        const rt = to > from ? from + 1 : from - 1;

        b[rt] = b[rf];
        b[rf] = ".";
    }

    const isPawn = piece.toLowerCase() === "p";

    return {
        board: b,
        turn: -s.turn,
        castle: castle || "-",
        ep: isPawn && Math.abs(to - from) === 32
            ? (from + to) / 2
            : -1,
        half: isPawn || captured !== "." || flag === "ep"
            ? 0
            : s.half + 1,
        full: s.full + (s.turn === -1 ? 1 : 0)
    };
}

// =====================================
// 7. GENERATE POSSIBLE MOVES
// =====================================

function pseudoMoves(s) {
    const b = s.board;
    const result = [];

    function add(from, to, flag = "") {
        if (b[to].toLowerCase() === "k") return;

        const p = b[from];

        if (
            p.toLowerCase() === "p" &&
            (to >> 4 === 0 || to >> 4 === 7)
        ) {
            for (const promotion of ["q", "r", "b", "n"]) {
                result.push([from, to, promotion, flag]);
            }
        } else {
            result.push([from, to, "", flag]);
        }
    }

    for (let from = 0; from < 128; from++) {
        if (!inside(from)) continue;

        const piece = b[from];

        if (color(piece) !== s.turn) continue;

        const p = piece.toLowerCase();

        // PAWNS
        if (p === "p") {
            const to = from - 16 * s.turn;

            if (inside(to) && b[to] === ".") {
                add(from, to);

                const double = to - 16 * s.turn;

                if (
                    (from >> 4) === (s.turn === 1 ? 6 : 1) &&
                    b[double] === "."
                ) {
                    add(from, double);
                }
            }

            for (const d of [-1, 1]) {
                const target = to + d;

                if (!inside(target)) continue;

                if (color(b[target]) === -s.turn) {
                    add(from, target);
                } else if (
                    target === s.ep &&
                    b[target] === "." &&
                    b[target + 16 * s.turn] ===
                    (s.turn === 1 ? "p" : "P")
                ) {
                    add(from, target, "ep");
                }
            }

            continue;
        }

        // OTHER PIECES
        const directions =
            p === "n" ? KNIGHT :
                p === "b" ? BISHOP :
                    p === "r" ? ROOK :
                        p === "q" ? [...BISHOP, ...ROOK] :
                            KING;

        for (const d of directions) {
            for (
                let to = from + d;
                inside(to);
                to += d
            ) {
                if (color(b[to]) === s.turn) break;

                add(from, to);

                if (
                    b[to] !== "." ||
                    p === "n" ||
                    p === "k"
                ) break;
            }
        }

        // CASTLING
        const home = s.turn === 1 ? 116 : 4;

        if (p === "k" && from === home && !inCheck(s)) {
            const shortRight = s.turn === 1 ? "K" : "k";
            const longRight = s.turn === 1 ? "Q" : "q";
            const rook = s.turn === 1 ? "R" : "r";

            if (
                s.castle.includes(shortRight) &&
                b[from + 3] === rook &&
                b[from + 1] === "." &&
                b[from + 2] === "." &&
                !attacked(s, from + 1, -s.turn) &&
                !attacked(s, from + 2, -s.turn)
            ) {
                add(from, from + 2, "castle");
            }

            if (
                s.castle.includes(longRight) &&
                b[from - 4] === rook &&
                b[from - 1] === "." &&
                b[from - 2] === "." &&
                b[from - 3] === "." &&
                !attacked(s, from - 1, -s.turn) &&
                !attacked(s, from - 2, -s.turn)
            ) {
                add(from, from - 2, "castle");
            }
        }
    }

    return result;
}

// =====================================
// 8. GENERATE ONLY LEGAL MOVES
// =====================================

function legalMoves(s) {
    return pseudoMoves(s).filter(move => {
        const next = applyMove(s, move);
        return !inCheck(next, s.turn);
    });
}

function moveKey(m) {
    return square(m[0]) + square(m[1]) + m[2];
}

// =====================================
// 9. CHECKMATE AND STALEMATE
// =====================================

function gameStatus() {
    const moves = legalMoves(state);

    if (moves.length === 0) {
        if (inCheck(state)) {
            return state.turn === 1
                ? "CHECKMATE! BLACK WINS!"
                : "CHECKMATE! WHITE WINS!";
        }

        return "STALEMATE! DRAW!";
    }

    if (inCheck(state)) {
        return "CHECK! " +
            (state.turn === 1 ? "WHITE" : "BLACK") +
            " KING IS UNDER ATTACK!";
    }

    return null;
}

// =====================================
// 10. SHOW ALL LEGAL MOVES
// =====================================

function showMoves() {
    const moves = legalMoves(state);

    console.log("\nLEGAL MOVES:");

    console.log(
        moves.map(moveKey).join("  ")
    );

    console.log();
}

// =====================================
// 11. UNDO LAST MOVE
// =====================================

function undo() {
    if (history.length === 0) {
        console.log("\nNothing to undo!");
        return;
    }

    state = history.pop();
    movesHistory.pop();

    console.log("\nLast move undone!");
}

// =====================================
// 12. RESTART GAME
// =====================================

function restart() {
    state = loadPosition(START_FEN);
    history = [];
    movesHistory = [];

    console.log("\nGame restarted!");
}

// =====================================
// 13. PROCESS PLAYER INPUT
// =====================================

function processInput(input) {
    const command = input.trim().toLowerCase();

    if (command === "quit") {
        rl.close();
        return;
    }

    if (command === "restart") {
        restart();
        return ask();
    }

    if (command === "undo") {
        undo();
        return ask();
    }

    if (command === "moves") {
        showMoves();
        return ask();
    }

    if (command === "help") {
        console.log(
            "\nEnter moves like e2e4 or e7e8q."
        );
        return ask();
    }

    if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(command)) {
        console.log("\nInvalid input. Example: e2e4");
        return ask();
    }

    const from = index(command.slice(0, 2));
    const to = index(command.slice(2, 4));
    const promotion = command[4] || "";

    const matching = legalMoves(state).filter(m =>
        m[0] === from &&
        m[1] === to &&
        (!promotion || m[2] === promotion)
    );

    if (matching.length === 0) {
        console.log("\nIllegal move! Try again.");
        return ask();
    }

    if (matching.length > 1) {
        console.log(
            "\nPromotion required: " +
            matching.map(m => moveKey(m)).join(", ")
        );
        return ask();
    }

    // Save complete previous state for undo.
    history.push({
        ...state,
        board: state.board.slice()
    });

    const move = matching[0];

    movesHistory.push(moveKey(move));

    state = applyMove(state, move);

    const status = gameStatus();

    display();

    if (status && status.startsWith("CHECKMATE")) {
        console.log("\n" + status);
        console.log("\nGame over!");
        return ask();
    }

    if (status && status.startsWith("STALEMATE")) {
        console.log("\n" + status);
        console.log("\nGame over!");
        return ask();
    }

    if (status) console.log("\n" + status);

    ask();
}

// =====================================
// 14. MAIN GAME LOOP
// =====================================

function ask() {
    rl.question(
        "\nEnter move or command: ",
        processInput
    );
}

rl.on("close", () => {
    console.log("\nThanks for playing Chess!");
    process.exit(0);
});

// START GAME
display();
ask();
