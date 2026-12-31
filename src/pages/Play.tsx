import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Chess, Square } from "chess.js";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  ArrowsClockwise,
  ChatCircleDots,
  PaperPlaneRight,
} from "@phosphor-icons/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { CERTIFICATIONS, PROFILE, PROJECTS } from "../data/portfolioData";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

const PIECE_UNICODE: Record<string, string> = {
  wp: "♙",
  wn: "♘",
  wb: "♗",
  wr: "♖",
  wq: "♕",
  wk: "♔",
  bp: "♟",
  bn: "♞",
  bb: "♝",
  br: "♜",
  bq: "♛",
  bk: "♚",
};

const PIECE_VALUES: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

function evaluateBoard(game: Chess): number {
  let score = 0;
  for (const row of game.board()) {
    for (const piece of row) {
      if (!piece) continue;
      const val = PIECE_VALUES[piece.type] || 0;
      score += piece.color === "b" ? val : -val;
    }
  }
  return score;
}

function pickBestBlackMove(game: Chess): string | null {
  const moves = game.moves();
  if (moves.length === 0) return null;

  let bestScore = -Infinity;
  let bestMoves: string[] = [];

  for (const move of moves) {
    game.move(move);
    let score = evaluateBoard(game);
    if (game.isCheckmate()) {
      score += 50000;
    } else if (game.inCheck()) {
      score += 45;
    }
    const replies = game.moves();
    let worstForBlack = Infinity;
    for (const reply of replies.slice(0, 18)) {
      game.move(reply);
      const replyScore = game.isCheckmate() ? -50000 : evaluateBoard(game);
      if (replyScore < worstForBlack) worstForBlack = replyScore;
      game.undo();
    }
    if (replies.length > 0) {
      score = worstForBlack;
    }
    game.undo();

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)] || moves[0];
}

function answerFromResume(query: string): string {
  const q = query.toLowerCase();
  const sections: string[] = [];

  if (q.includes("placement") || q.includes("mern") || q.includes("redis") || q.includes("newman") || q.includes("k6")) {
    const p = PROJECTS[0];
    sections.push(
      `• ${p.title} (${p.period}): ${p.summary}\n  Actions: ${p.actions.join(" ")}\n  Results: ${p.result}`
    );
  }

  if (q.includes("churn") || q.includes("mlops") || q.includes("serverless") || q.includes("terraform") || q.includes("lambda") || q.includes("oidc")) {
    const p = PROJECTS[1];
    sections.push(
      `• ${p.title} (${p.period}): ${p.summary}\n  Actions: ${p.actions.join(" ")}\n  Result: ${p.result}`
    );
  }

  if (q.includes("eks") || q.includes("kubernetes") || q.includes("three tier") || q.includes("3 tier")) {
    const p = PROJECTS[2];
    sections.push(
      `• ${p.title} (${p.period}): ${p.summary}\n  Actions: ${p.actions.join(" ")}\n  Result: ${p.result}`
    );
  }

  if (q.includes("meet") || q.includes("chrome") || q.includes("extension") || q.includes("gemini") || q.includes("summariser")) {
    const p = PROJECTS[3];
    sections.push(
      `• ${p.title} (${p.period}): ${p.summary}\n  Actions: ${p.actions.join(" ")}\n  Result: ${p.result}`
    );
  }

  if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("cpi") || q.includes("ddu") || q.includes("degree")) {
    sections.push(
      `Education:\n• ${PROFILE.degree} at ${PROFILE.university} (${PROFILE.educationPeriod}), CPI: ${PROFILE.cpi}.`
    );
  }

  if (q.includes("cert") || q.includes("aws") || q.includes("nptel") || q.includes("credly") || q.includes("google cloud")) {
    const lines = CERTIFICATIONS.map(
      (c) => `• ${c.title} (${c.issuer}, ${c.date}${c.highlight ? `, ${c.highlight}` : ""})`
    );
    sections.push(`Certifications & Achievements:\n${lines.join("\n")}`);
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("linkedin") || q.includes("github") || q.includes("leetcode")) {
    sections.push(
      `Contact:\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• Location: ${PROFILE.location}\n• GitHub: ${PROFILE.socials.github}\n• LinkedIn: ${PROFILE.socials.linkedin}\n• LeetCode: ${PROFILE.socials.leetcode}`
    );
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("devops")) {
    sections.push(
      `Skills & Stack:\n• Cloud & DevOps: AWS (EC2, S3, IAM, VPC, Lambda, API Gateway, ECR, EKS, Elastic Beanstalk, ALB, Route 53, ElastiCache Redis, DynamoDB, KMS, CloudWatch), Docker, Kubernetes, Helm, Argo CD, Terraform, GitHub Actions, Prometheus, Grafana\n• Full Stack: React.js, Tailwind CSS, Material UI, TanStack Query, Node.js, Express.js, MongoDB, MySQL, JWT, REST APIs\n• Languages: Python, Java, JavaScript, SQL, Shell Scripting`
    );
  }

  if (
    sections.length === 0 &&
    (q.includes("project") || q.includes("work") || q.includes("build"))
  ) {
    sections.push(
      `Rushi has 4 featured engineering projects:\n1. College Placement Portal (MERN + AWS Elastic Beanstalk, 132ms avg across 124 assertions, 250+ k6 users)\n2. Automated Serverless Model Deployment on AWS (80% accuracy, GitHub OIDC, Terraform, Lambda, Grafana)\n3. Three Tier App Deployment on AWS EKS (Kubernetes Deployments, Services, Ingress)\n4. AI Meet Summariser: Chrome Extension (Manifest V3, MutationObserver, Gemini/OpenAI/Hugging Face)`
    );
  }

  if (sections.length > 0) {
    return sections.join("\n\n");
  }

  return `I am ${PROFILE.fullName}'s Resume Assistant. Ask about his AWS & DevOps projects, the MERN College Placement Portal, his AI Meet Summariser Chrome Extension, DDU education (CPI ${PROFILE.cpi}), AWS & NPTEL Top 5% certifications, or contact details.`;
}

const SUGGESTIONS = [
  "Tell me about the AWS MLOps project",
  "College Placement Portal metrics?",
  "Certifications & CPI?",
  "How to contact Rushi?",
];

export const Play: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: `Ask anything about ${PROFILE.fullName}'s resume: DevOps pipelines, MERN architecture, AWS and NPTEL credentials, or contact links.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [inputError, setInputError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const chessRef = useRef<Chess>(new Chess());
  const botTimeoutRef = useRef<number | null>(null);
  const [, setBoardTick] = useState(0);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<Square[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [thinking, setThinking] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    return () => {
      if (botTimeoutRef.current !== null) {
        window.clearTimeout(botTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setInputError("Enter a question about Rushi's projects, skills, or education.");
      return;
    }
    setInputError("");
    const reply = answerFromResume(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: reply },
    ]);
    setInput("");
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const boardSquares = useMemo(() => {
    const files = flipped
      ? ["h", "g", "f", "e", "d", "c", "b", "a"]
      : ["a", "b", "c", "d", "e", "f", "g", "h"];
    const ranks = flipped
      ? ["1", "2", "3", "4", "5", "6", "7", "8"]
      : ["8", "7", "6", "5", "4", "3", "2", "1"];
    const squares: { square: Square; file: string; rank: string; isLight: boolean }[] = [];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sq = `${files[f]}${ranks[r]}` as Square;
        const fileIdx = files[f].charCodeAt(0) - 97;
        const rankNum = parseInt(ranks[r], 10);
        const isLight = (fileIdx + rankNum) % 2 === 1;
        squares.push({ square: sq, file: files[f], rank: ranks[r], isLight });
      }
    }
    return squares;
  }, [flipped]);

  const game = chessRef.current;

  const handleSquareClick = (sq: Square) => {
    if (thinking || game.isGameOver() || game.turn() !== "w") return;

    if (selectedSquare && legalTargets.includes(sq)) {
      const moved = game.move({ from: selectedSquare, to: sq, promotion: "q" });
      if (moved) {
        setLastMove({ from: selectedSquare, to: sq });
        setSelectedSquare(null);
        setLegalTargets([]);
        setBoardTick((t) => t + 1);

        if (!game.isGameOver()) {
          setThinking(true);
          botTimeoutRef.current = window.setTimeout(() => {
            const aiSan = pickBestBlackMove(game);
            if (aiSan) {
              const res = game.move(aiSan);
              if (res) {
                setLastMove({ from: res.from, to: res.to });
              }
            }
            setThinking(false);
            setBoardTick((t) => t + 1);
          }, 300);
        }
        return;
      }
    }

    const piece = game.get(sq);
    if (piece && piece.color === "w") {
      setSelectedSquare(sq);
      const moves = game.moves({ square: sq, verbose: true });
      setLegalTargets(moves.map((m) => m.to));
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  const resetChess = () => {
    if (botTimeoutRef.current !== null) {
      window.clearTimeout(botTimeoutRef.current);
      botTimeoutRef.current = null;
    }
    chessRef.current = new Chess();
    setSelectedSquare(null);
    setLegalTargets([]);
    setLastMove(null);
    setThinking(false);
    setBoardTick((t) => t + 1);
  };

  const statusText = (() => {
    if (game.isCheckmate()) {
      return game.turn() === "w" ? "Checkmate · Rushi wins" : "Checkmate · You win";
    }
    if (game.isDraw()) return "Draw";
    if (thinking) return "Rushi is thinking...";
    return game.turn() === "w" ? "Your turn (White)" : "Rushi's turn (Black)";
  })();

  const history = game.history();
  const movePairs: { moveNum: number; white: string; black?: string }[] = [];
  for (let i = 0; i < history.length; i += 2) {
    movePairs.push({
      moveNum: i / 2 + 1,
      white: history[i],
      black: history[i + 1],
    });
  }

  return (
    <main id="main-content" className="subpage-wrap">
      <ScrollReveal variant="left" duration={600}>
        <Link to="/" className="back-button button-sm" data-cursor="disable">
          <ArrowLeft size={16} weight="bold" />
          <span>Back to Home</span>
        </Link>
      </ScrollReveal>

      <div className="play-layout">
        {/* LEFT PANEL: RESUME Q&A ASSISTANT */}
        <ScrollReveal variant="up" delay={100} duration={750}>
          <section className="chat-panel" aria-label="Talk with Rushi Resume Assistant">
          <div className="chat-panel-header">
            <span className="title-3" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <ChatCircleDots size={18} weight="bold" color="#ff4d2d" />
              <span>Talk with me</span>
            </span>
            <span className="caption-4" style={{ color: "#ff4d2d" }}>
              Resume Q&amp;A
            </span>
          </div>

          <div className="chat-messages" data-lenis-prevent>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`chat-bubble body-6 ${msg.role === "user" ? "is-user" : "is-assistant"}`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-suggestions">
            {SUGGESTIONS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chat-chip caption-4"
                onClick={() => sendPrompt(prompt)}
                data-cursor="disable"
              >
                {prompt}
              </button>
            ))}
          </div>

          {inputError && (
            <p className="form-error-msg caption-4" role="alert">
              {inputError}
            </p>
          )}

          <form className="chat-input-form" onSubmit={handleChatSubmit} noValidate>
            <input
              id="chat-question-input"
              name="chatQuestion"
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (inputError) setInputError("");
              }}
              placeholder="Ask about AWS, Terraform, MERN, CPI..."
              aria-label="Ask about Rushi Hansora"
              aria-invalid={Boolean(inputError)}
              data-cursor="disable"
            />
            <button
              type="submit"
              className="chat-send-btn button-sm"
              aria-label="Send question"
              data-cursor="disable"
            >
              <PaperPlaneRight size={16} weight="fill" />
            </button>
          </form>
        </section>
        </ScrollReveal>

        {/* RIGHT PANEL: PLAYABLE CHESS BOARD */}
        <ScrollReveal variant="right" delay={200} duration={750}>
        <section className="chess-arena" aria-label="Play Chess against Rushi">
          <div className="chess-column">
            <div className="player-bar">
              <div className="player-info">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  className="player-avatar"
                />
                <div>
                  <div className="body-4">{PROFILE.fullName}</div>
                  <div className="caption-5" style={{ color: "#ff4d2d" }}>
                    Bot Opponent (Black)
                  </div>
                </div>
              </div>
              <span className="caption-4" style={{ color: "#adacac" }}>
                {statusText}
              </span>
            </div>

            <div className="chess-board-wrapper" role="grid" aria-label="Chess Board">
              {boardSquares.map((cell, idx) => {
                const piece = game.get(cell.square);
                const symbol = piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] : "";
                const isSelected = selectedSquare === cell.square;
                const isTarget = legalTargets.includes(cell.square);
                const isLast =
                  lastMove?.from === cell.square || lastMove?.to === cell.square;
                const showRank = idx % 8 === 0;
                const showFile = idx >= 56;

                return (
                  <button
                    key={cell.square}
                    type="button"
                    onClick={() => handleSquareClick(cell.square)}
                    className={`chess-square ${cell.isLight ? "is-light" : "is-dark"} ${
                      isSelected ? "is-selected" : ""
                    } ${isLast ? "is-last-move" : ""}`}
                    aria-label={`${cell.square}${piece ? ` ${piece.color}${piece.type}` : ""}`}
                    data-cursor="disable"
                  >
                    {showRank && (
                      <span
                        className="chess-coord-rank"
                        style={{ color: cell.isLight ? "#232326" : "#e8e4dc" }}
                      >
                        {cell.rank}
                      </span>
                    )}
                    {showFile && (
                      <span
                        className="chess-coord-file"
                        style={{ color: cell.isLight ? "#232326" : "#e8e4dc" }}
                      >
                        {cell.file}
                      </span>
                    )}
                    {symbol && (
                      <span
                        className={isLast ? "chess-piece-pop" : undefined}
                        style={{
                          color: piece?.color === "w" ? "#ffffff" : "#141416",
                          textShadow:
                            piece?.color === "w"
                              ? "0 1px 3px rgba(0,0,0,0.65)"
                              : "0 1px 2px rgba(255,255,255,0.2)",
                        }}
                      >
                        {symbol}
                      </span>
                    )}
                    {isTarget && <span className="chess-legal-dot" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="player-bar">
              <div className="player-info">
                <div
                  className="player-avatar"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255, 77, 45, 0.2)",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  YOU
                </div>
                <div>
                  <div className="body-4">You</div>
                  <div className="caption-5" style={{ color: "#adacac" }}>
                    White Pieces
                  </div>
                </div>
              </div>
              <span className="caption-4" style={{ color: "#ff4d2d" }}>
                {game.inCheck() ? "Check" : "Tap piece to move"}
              </span>
            </div>
          </div>

          <aside className="chess-sidebar" aria-label="Chess Move Log and Controls">
            <div className="caption-3" style={{ letterSpacing: 1.4, color: "#ff4d2d" }}>
              MOVES
            </div>
            <div className="moves-log" data-lenis-prevent>
              {movePairs.length === 0 ? (
                <span style={{ color: "#8c8c94" }}>Make an opening move...</span>
              ) : (
                movePairs.map((pair) => (
                  <div key={pair.moveNum}>
                    {pair.moveNum}. {pair.white} {pair.black || ""}
                  </div>
                ))
              )}
            </div>

            <div className="chess-controls">
              <button
                type="button"
                className="chess-btn button-sm"
                onClick={resetChess}
                data-cursor="disable"
              >
                <ArrowCounterClockwise
                  size={14}
                  weight="bold"
                  style={{ verticalAlign: "middle", marginRight: 6 }}
                />
                New Game
              </button>
              <button
                type="button"
                className="chess-btn button-sm"
                onClick={() => setFlipped((f) => !f)}
                data-cursor="disable"
              >
                <ArrowsClockwise
                  size={14}
                  weight="bold"
                  style={{ verticalAlign: "middle", marginRight: 6 }}
                />
                Flip Board
              </button>
            </div>
          </aside>
        </section>
        </ScrollReveal>
      </div>
    </main>
  );
};
