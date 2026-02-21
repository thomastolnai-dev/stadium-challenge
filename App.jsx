import { useState } from "react";

// ============================================================
// DATA
// ============================================================
const PLAYERS = [
  { id: 1, name: "Player 1", emoji: "⚽", color: "#00C896" },
  { id: 2, name: "Player 2", emoji: "🏀", color: "#FF6B35" },
  { id: 3, name: "Player 3", emoji: "🎾", color: "#FFD700" },
  { id: 4, name: "Player 4", emoji: "🏊", color: "#7B61FF" },
  { id: 5, name: "Player 5", emoji: "🏋️", color: "#FF4D8B" },
  { id: 6, name: "Player 6", emoji: "🚴", color: "#00BFFF" },
];

const ROUNDS = [
  {
    id: 1,
    name: "WARM-UP DRILLS",
    subtitle: "Pick the right modal verb!",
    icon: "🏟️",
    color: "#00C896",
    type: "multiple_choice",
    questions: [
      {
        q: "Cristiano Ronaldo _____ score amazing goals. He's incredible!",
        options: ["can", "mustn't", "should to", "don't have to"],
        answer: 0,
        modal: "CAN",
        tip: "CAN = ability / what someone is able to do",
      },
      {
        q: "Players _____ cheat in a match. It's not allowed!",
        options: ["can", "mustn't", "might", "could"],
        answer: 1,
        modal: "MUSTN'T",
        tip: "MUSTN'T = prohibition, it is not allowed",
      },
      {
        q: "If you want to improve, you _____ practise every day.",
        options: ["mustn't", "might", "should", "have"],
        answer: 2,
        modal: "SHOULD",
        tip: "SHOULD = advice / what is a good idea",
      },
      {
        q: "I _____ play football when I was 5, but now I can!",
        options: ["can", "couldn't", "must", "should"],
        answer: 1,
        modal: "COULDN'T",
        tip: "COULDN'T = past inability / not able to do something in the past",
      },
      {
        q: "It _____ rain during the match. Let's bring an umbrella!",
        options: ["must", "should", "might", "can to"],
        answer: 2,
        modal: "MIGHT",
        tip: "MIGHT = possibility / something that could happen",
      },
      {
        q: "All athletes _____ follow the rules of the game.",
        options: ["might", "must", "couldn't", "may to"],
        answer: 1,
        modal: "MUST",
        tip: "MUST = strong obligation / it is necessary",
      },
    ],
  },
  {
    id: 2,
    name: "MATCH DAY",
    subtitle: "Spot the mistake in each sentence!",
    icon: "🎯",
    color: "#FF6B35",
    type: "error_spot",
    questions: [
      {
        sentence: "She cans swim very fast.",
        wrongWord: "cans",
        correct: "can",
        fullCorrect: "She can swim very fast.",
        modal: "CAN",
        rule: "Modal verbs NEVER add -s. Not 'cans', 'musts', 'shoulds'!",
        options: ["can", "could", "No mistake!", "to can"],
      },
      {
        sentence: "You must to wear shin guards in football.",
        wrongWord: "must to",
        correct: "must",
        fullCorrect: "You must wear shin guards in football.",
        modal: "MUST",
        rule: "After a modal verb, use the BASE VERB — no 'to'!",
        options: ["must", "must to", "No mistake!", "musts"],
      },
      {
        sentence: "He should trains harder before the Olympics.",
        wrongWord: "trains",
        correct: "train",
        fullCorrect: "He should train harder before the Olympics.",
        modal: "SHOULD",
        rule: "After SHOULD, use the base verb without -s or -ed.",
        options: ["train", "trained", "No mistake!", "training"],
      },
      {
        sentence: "They might to win the championship this year!",
        wrongWord: "might to",
        correct: "might",
        fullCorrect: "They might win the championship this year!",
        modal: "MIGHT",
        rule: "MIGHT + base verb. Never MIGHT + TO + verb!",
        options: ["might", "mights", "No mistake!", "might to"],
      },
      {
        sentence: "Could you to pass me the ball?",
        wrongWord: "to pass",
        correct: "pass",
        fullCorrect: "Could you pass me the ball?",
        modal: "COULD",
        rule: "COULD + base verb. Drop the 'to'!",
        options: ["pass", "to pass", "No mistake!", "passing"],
      },
      {
        sentence: "Players mustn't to argue with the referee.",
        wrongWord: "mustn't to",
        correct: "mustn't",
        fullCorrect: "Players mustn't argue with the referee.",
        modal: "MUSTN'T",
        rule: "MUSTN'T + base verb — never use 'to' after a modal!",
        options: ["mustn't", "must to", "No mistake!", "mustn't to"],
      },
    ],
  },
  {
    id: 3,
    name: "CHAMPIONSHIP FINAL",
    subtitle: "Complete the sports story!",
    icon: "🏆",
    color: "#FFD700",
    type: "story_fill",
    story: {
      title: "The Big Match",
      // Each part is either plain text or a gap (dropdown)
      parts: [
        { text: "Maria is a talented football player. She ", isGap: false },
        { isGap: true, gapId: 0 },
        { text: " score goals from far away. Her coach says she ", isGap: false },
        { isGap: true, gapId: 1 },
        { text: " practise every day if she wants to play in the World Cup. Before the final match, the coach warned: 'You ", isGap: false },
        { isGap: true, gapId: 2 },
        { text: " be late — the game starts at 3pm!' Maria felt nervous. She thought: 'I ", isGap: false },
        { isGap: true, gapId: 3 },
        { text: " win... but I ", isGap: false },
        { isGap: true, gapId: 4 },
        { text: " lose too. Anything ", isGap: false },
        { isGap: true, gapId: 5 },
        { text: " happen!' In the end, Maria scored the winning goal. Champions ", isGap: false },
        { isGap: true, gapId: 6 },
        { text: " never give up!", isGap: false },
      ],
      gaps: [
        { id: 0, options: ["can", "cans", "must to", "should to"], answer: 0, modal: "CAN" },
        { id: 1, options: ["should", "shoulds", "should to", "mights"], answer: 0, modal: "SHOULD" },
        { id: 2, options: ["mustn't", "must to", "can to", "mighted"], answer: 0, modal: "MUSTN'T" },
        { id: 3, options: ["might", "mights", "might to", "musting"], answer: 0, modal: "MIGHT" },
        { id: 4, options: ["might", "mights", "could to", "musting"], answer: 0, modal: "MIGHT" },
        { id: 5, options: ["could", "coulds", "could to", "musing"], answer: 0, modal: "COULD" },
        { id: 6, options: ["must", "musts", "must to", "musting"], answer: 0, modal: "MUST" },
      ],
    },
  },
];

// ============================================================
// MAIN APP
// ============================================================
export default function StadiumChallenge() {
  const [screen, setScreen] = useState("setup");
  const [numPlayers, setNumPlayers] = useState(4);
  const [playerNames, setPlayerNames] = useState(PLAYERS.map((p) => p.name));
  const [round, setRound] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState({});
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [showFeedback, setShowFeedback] = useState(null);
  const [storyAnswers, setStoryAnswers] = useState({});
  const [storySubmitted, setStorySubmitted] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);
  const [lastGainedScores, setLastGainedScores] = useState({});

  const activePlayers = PLAYERS.slice(0, numPlayers).map((p, i) => ({
    ...p,
    name: playerNames[i] || p.name,
  }));

  function initGame() {
    const s = {};
    activePlayers.forEach((p) => (s[p.id] = 0));
    setScores(s);
    setRound(0);
    setQIndex(0);
    setCurrentPlayer(0);
    setShowFeedback(null);
    setStoryAnswers({});
    setStorySubmitted(false);
    setRoundComplete(false);
    setLastGainedScores({});
    setScreen("game");
  }

  const currentRound = ROUNDS[round];
  const isLastRound = round === ROUNDS.length - 1;

  function handleAnswer(correct) {
    if (showFeedback) return;
    const pid = activePlayers[currentPlayer].id;
    const gained = {};
    if (correct) {
      gained[pid] = 10;
      setScores((prev) => ({ ...prev, [pid]: prev[pid] + 10 }));
    }
    setLastGainedScores(gained);
    const q = currentRound.questions[qIndex];
    setShowFeedback({ correct, tip: q.tip || q.rule, playerIdx: currentPlayer });
  }

  function handleNext() {
    setShowFeedback(null);
    setLastGainedScores({});
    const nextQ = qIndex + 1;
    if (nextQ >= currentRound.questions.length) {
      setRoundComplete(true);
    } else {
      setQIndex(nextQ);
      setCurrentPlayer((prev) => (prev + 1) % numPlayers);
    }
  }

  function handleNextRound() {
    setRoundComplete(false);
    setQIndex(0);
    setCurrentPlayer(0);
    setShowFeedback(null);
    setStoryAnswers({});
    setStorySubmitted(false);
    if (isLastRound) {
      setScreen("results");
    } else {
      setRound((r) => r + 1);
    }
  }

  function handleStoryAnswer(gapId, optionIdx) {
    setStoryAnswers((prev) => ({ ...prev, [gapId]: optionIdx }));
  }

  function handleStorySubmit() {
    const gaps = currentRound.story.gaps;
    const newScores = { ...scores };
    const gained = {};
    gaps.forEach((gap) => {
      if (storyAnswers[gap.id] === gap.answer) {
        activePlayers.forEach((p) => {
          newScores[p.id] = (newScores[p.id] || 0) + 5;
          gained[p.id] = (gained[p.id] || 0) + 5;
        });
      }
    });
    setScores(newScores);
    setLastGainedScores(gained);
    setStorySubmitted(true);
  }

  const sortedPlayers = [...activePlayers].sort(
    (a, b) => (scores[b.id] || 0) - (scores[a.id] || 0)
  );

  if (screen === "setup") {
    return (
      <SetupScreen
        numPlayers={numPlayers}
        setNumPlayers={setNumPlayers}
        playerNames={playerNames}
        setPlayerNames={setPlayerNames}
        onStart={initGame}
      />
    );
  }

  if (screen === "results") {
    return (
      <ResultsScreen
        players={activePlayers}
        scores={scores}
        sortedPlayers={sortedPlayers}
        onRestart={() => setScreen("setup")}
      />
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a 0%, #0d1f2d 50%, #0a1a0a 100%)",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
      overflowX: "hidden",
    }}>
      {/* HEADER */}
      <div style={{
        background: "rgba(255,255,255,0.05)",
        borderBottom: "2px solid rgba(255,255,255,0.1)",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "8px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "28px" }}>{currentRound.icon}</span>
          <div>
            <div style={{ fontSize: "11px", color: "#aaa", letterSpacing: "2px", textTransform: "uppercase" }}>
              Round {round + 1} of {ROUNDS.length}
            </div>
            <div style={{ fontSize: "16px", fontWeight: "800", color: currentRound.color }}>
              {currentRound.name}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {activePlayers.map((p) => (
            <div key={p.id} style={{
              background: `${p.color}22`,
              border: `2px solid ${p.color}`,
              borderRadius: "20px",
              padding: "4px 12px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              fontWeight: "700",
            }}>
              <span>{p.emoji}</span>
              <span style={{ color: p.color }}>{p.name}</span>
              <span>{scores[p.id] || 0}</span>
              {lastGainedScores[p.id] && (
                <span style={{ color: "#FFD700", fontSize: "11px", animation: "bounce 0.5s ease" }}>
                  +{lastGainedScores[p.id]}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {roundComplete ? (
        <RoundCompleteScreen
          round={currentRound}
          scores={scores}
          players={activePlayers}
          sortedPlayers={sortedPlayers}
          isLastRound={isLastRound}
          onNext={handleNextRound}
        />
      ) : currentRound.type === "multiple_choice" ? (
        <MCRound
          round={currentRound}
          qIndex={qIndex}
          currentPlayer={activePlayers[currentPlayer]}
          showFeedback={showFeedback}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      ) : currentRound.type === "error_spot" ? (
        <ErrorSpotRound
          round={currentRound}
          qIndex={qIndex}
          currentPlayer={activePlayers[currentPlayer]}
          showFeedback={showFeedback}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      ) : (
        <StoryRound
          round={currentRound}
          storyAnswers={storyAnswers}
          storySubmitted={storySubmitted}
          onAnswer={handleStoryAnswer}
          onSubmit={handleStorySubmit}
          onNext={handleNextRound}
          players={activePlayers}
          scores={scores}
          lastGainedScores={lastGainedScores}
        />
      )}

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes pop { 0%{transform:scale(0.85);opacity:0} 100%{transform:scale(1);opacity:1} }
        @keyframes slide { 0%{transform:translateY(24px);opacity:0} 100%{transform:translateY(0);opacity:1} }
        @keyframes glow { 0%,100%{box-shadow:0 0 10px rgba(255,215,0,0.3)} 50%{box-shadow:0 0 35px rgba(255,215,0,0.75)} }
      `}</style>
    </div>
  );
}

// ============================================================
// SETUP SCREEN
// ============================================================
function SetupScreen({ numPlayers, setNumPlayers, playerNames, setPlayerNames, onStart }) {
  function updateName(i, val) {
    const n = [...playerNames];
    n[i] = val;
    setPlayerNames(n);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a, #0d1f2d, #0a1a0a)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
    }}>
      <div style={{ textAlign: "center", marginBottom: "30px", animation: "pop 0.6s ease" }}>
        <div style={{ fontSize: "60px", marginBottom: "8px" }}>🏟️</div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "900",
          margin: "0",
          background: "linear-gradient(90deg, #00C896, #FFD700, #FF6B35)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "2px",
        }}>STADIUM CHALLENGE</h1>
        <div style={{ color: "#aaa", fontSize: "14px", letterSpacing: "3px", marginTop: "4px" }}>
          MODAL VERBS · SPORTS EDITION
        </div>
      </div>

      <div style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "20px",
        padding: "28px",
        width: "100%",
        maxWidth: "500px",
      }}>
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "13px", color: "#aaa", letterSpacing: "2px", marginBottom: "10px" }}>
            NUMBER OF PLAYERS
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {[2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                onClick={() => setNumPlayers(n)}
                style={{
                  padding: "10px 16px",
                  borderRadius: "10px",
                  border: "2px solid",
                  borderColor: numPlayers === n ? "#00C896" : "rgba(255,255,255,0.2)",
                  background: numPlayers === n ? "#00C89622" : "transparent",
                  color: numPlayers === n ? "#00C896" : "#888",
                  fontWeight: "700",
                  fontSize: "16px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontSize: "13px", color: "#aaa", letterSpacing: "2px", marginBottom: "10px" }}>
            PLAYER NAMES
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {PLAYERS.slice(0, numPlayers).map((p, i) => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "22px" }}>{p.emoji}</span>
                <input
                  value={playerNames[i]}
                  onChange={(e) => updateName(i, e.target.value)}
                  placeholder={`Player ${i + 1}`}
                  style={{
                    flex: 1,
                    background: `${p.color}15`,
                    border: `2px solid ${p.color}44`,
                    borderRadius: "10px",
                    padding: "10px 14px",
                    color: "#fff",
                    fontSize: "15px",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div style={{
          background: "rgba(255,215,0,0.08)",
          border: "1px solid rgba(255,215,0,0.2)",
          borderRadius: "12px",
          padding: "14px",
          marginBottom: "24px",
          fontSize: "13px",
          color: "#ccc",
          lineHeight: "1.7",
        }}>
          🏟️ <strong style={{ color: "#FFD700" }}>3 ROUNDS:</strong> Warm-Up Drills → Match Day → Championship Final<br />
          🎯 Each correct answer = <strong style={{ color: "#00C896" }}>+10 points</strong><br />
          👥 Players take turns — everyone gets a chance!<br />
          📖 Final round is a <strong style={{ color: "#FFD700" }}>team story challenge (+5 each)</strong>
        </div>

        <button
          onClick={onStart}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "none",
            background: "linear-gradient(90deg, #00C896, #00A878)",
            color: "#fff",
            fontSize: "18px",
            fontWeight: "900",
            cursor: "pointer",
            letterSpacing: "2px",
          }}
        >
          ⚡ KICK OFF!
        </button>
      </div>

      <style>{`@keyframes pop{0%{transform:scale(0.8);opacity:0}100%{transform:scale(1);opacity:1}}`}</style>
    </div>
  );
}

// ============================================================
// SHARED: PLAYER TURN BADGE
// ============================================================
function PlayerTurnBadge({ player, label }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      background: `${player.color}15`,
      border: `2px solid ${player.color}`,
      borderRadius: "14px",
      padding: "10px 16px",
      marginBottom: "20px",
      animation: "pop 0.3s ease",
    }}>
      <span style={{ fontSize: "28px" }}>{player.emoji}</span>
      <div>
        <div style={{ fontSize: "11px", color: "#aaa", letterSpacing: "1px" }}>{label}</div>
        <div style={{ fontSize: "18px", fontWeight: "800", color: player.color }}>{player.name}</div>
      </div>
    </div>
  );
}

// ============================================================
// SHARED: FEEDBACK PANEL
// ============================================================
function FeedbackPanel({ feedback, correctText, tipText, roundColor, onNext }) {
  return (
    <div style={{ animation: "pop 0.3s ease" }}>
      <div style={{
        background: feedback.correct ? "rgba(0,200,150,0.15)" : "rgba(255,77,139,0.15)",
        border: `2px solid ${feedback.correct ? "#00C896" : "#FF4D8B"}`,
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "14px",
      }}>
        <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "10px", color: feedback.correct ? "#00C896" : "#FF4D8B" }}>
          {feedback.correct ? "⚡ Correct! +10 points!" : "❌ Not quite..."}
        </div>
        <div style={{ fontSize: "14px", color: "#ddd", marginBottom: "10px" }}>
          <strong>✓ Answer:</strong> {correctText}
        </div>
        {tipText && (
          <div style={{
            background: "rgba(255,215,0,0.08)",
            border: "1px solid rgba(255,215,0,0.25)",
            borderRadius: "10px",
            padding: "12px",
            fontSize: "13px",
            color: "#FFD700",
          }}>
            💡 {tipText}
          </div>
        )}
      </div>
      <button
        onClick={onNext}
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "12px",
          border: "none",
          background: `linear-gradient(90deg, ${roundColor}, ${roundColor}99)`,
          color: "#fff",
          fontSize: "16px",
          fontWeight: "800",
          cursor: "pointer",
        }}
      >
        NEXT →
      </button>
    </div>
  );
}

// ============================================================
// MULTIPLE CHOICE ROUND
// ============================================================
function MCRound({ round, qIndex, currentPlayer, showFeedback, onAnswer, onNext }) {
  const q = round.questions[qIndex];
  const total = round.questions.length;

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", animation: "slide 0.4s ease" }}>
      {/* Progress bar */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <div style={{ flex: 1, height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
          <div style={{
            width: `${(qIndex / total) * 100}%`,
            height: "100%",
            background: round.color,
            transition: "width 0.3s ease",
            borderRadius: "4px",
          }} />
        </div>
        <span style={{ color: "#888", fontSize: "13px" }}>{qIndex + 1}/{total}</span>
      </div>

      <PlayerTurnBadge player={currentPlayer} label="IT'S YOUR TURN" />

      {/* Question */}
      <div style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "18px",
        padding: "28px",
        marginBottom: "20px",
      }}>
        <div style={{ fontSize: "12px", color: "#aaa", letterSpacing: "2px", marginBottom: "14px" }}>
          ⚽ COMPLETE THE SENTENCE
        </div>
        <div style={{ fontSize: "clamp(15px, 2.5vw, 20px)", lineHeight: "1.7", fontWeight: "600" }}>
          {q.q}
        </div>
      </div>

      {!showFeedback ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onAnswer(i === q.answer)}
              style={{
                padding: "16px 20px",
                borderRadius: "14px",
                border: "2px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.05)",
                color: "#fff",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = round.color; e.currentTarget.style.background = `${round.color}22`; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            >
              <span style={{
                display: "inline-block", width: "24px", height: "24px", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)", textAlign: "center", lineHeight: "24px",
                fontSize: "12px", marginRight: "10px", fontWeight: "900",
              }}>
                {["A","B","C","D"][i]}
              </span>
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <FeedbackPanel
          feedback={showFeedback}
          correctText={q.options[q.answer]}
          tipText={q.tip}
          roundColor={round.color}
          onNext={onNext}
        />
      )}
    </div>
  );
}

// ============================================================
// ERROR SPOT ROUND
// ============================================================
function ErrorSpotRound({ round, qIndex, currentPlayer, showFeedback, onAnswer, onNext }) {
  const q = round.questions[qIndex];
  const total = round.questions.length;

  function renderSentence(sentence, wrongWord) {
    const lower = sentence.toLowerCase();
    const idx = lower.indexOf(wrongWord.toLowerCase());
    if (idx === -1) return <span>{sentence}</span>;
    return (
      <>
        {sentence.slice(0, idx)}
        <span style={{
          color: "#FF4D8B",
          background: "rgba(255,77,139,0.2)",
          borderRadius: "4px",
          padding: "0 4px",
          textDecoration: "underline wavy #FF4D8B",
          fontWeight: "800",
        }}>
          {sentence.slice(idx, idx + wrongWord.length)}
        </span>
        {sentence.slice(idx + wrongWord.length)}
      </>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", animation: "slide 0.4s ease" }}>
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <div style={{ flex: 1, height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
          <div style={{ width: `${(qIndex / total) * 100}%`, height: "100%", background: round.color, transition: "width 0.3s", borderRadius: "4px" }} />
        </div>
        <span style={{ color: "#888", fontSize: "13px" }}>{qIndex + 1}/{total}</span>
      </div>

      <PlayerTurnBadge player={currentPlayer} label="SPOT THE MISTAKE!" />

      <div style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "18px",
        padding: "28px",
        marginBottom: "16px",
      }}>
        <div style={{ fontSize: "12px", color: "#aaa", letterSpacing: "2px", marginBottom: "14px" }}>
          🔍 WHAT SHOULD REPLACE THE UNDERLINED WORD?
        </div>
        <div style={{ fontSize: "clamp(16px, 2.5vw, 22px)", lineHeight: "1.8", fontWeight: "600" }}>
          "{renderSentence(q.sentence, q.wrongWord)}"
        </div>
      </div>

      {!showFeedback ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onAnswer(opt === q.correct)}
              style={{
                padding: "16px 20px",
                borderRadius: "14px",
                border: "2px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.05)",
                color: "#fff",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = round.color; e.currentTarget.style.background = `${round.color}22`; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            >
              <span style={{
                display: "inline-block", width: "24px", height: "24px", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)", textAlign: "center", lineHeight: "24px",
                fontSize: "12px", marginRight: "10px", fontWeight: "900",
              }}>
                {["A","B","C","D"][i]}
              </span>
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <FeedbackPanel
          feedback={showFeedback}
          correctText={`"${q.fullCorrect}"`}
          tipText={q.rule}
          roundColor={round.color}
          onNext={onNext}
        />
      )}
    </div>
  );
}

// ============================================================
// STORY FILL ROUND
// ============================================================
function StoryRound({ round, storyAnswers, storySubmitted, onAnswer, onSubmit, onNext, players, scores, lastGainedScores }) {
  const { story } = round;
  const { gaps, parts } = story;
  const totalGaps = gaps.length;
  const filledGaps = Object.keys(storyAnswers).length;

  function isGapCorrect(gapId) {
    return storyAnswers[gapId] === gaps[gapId].answer;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", animation: "slide 0.4s ease" }}>
      {/* Team badge */}
      <div style={{
        display: "flex", alignItems: "center", gap: "10px",
        background: "rgba(255,215,0,0.1)",
        border: "2px solid rgba(255,215,0,0.4)",
        borderRadius: "14px", padding: "12px 18px", marginBottom: "20px",
      }}>
        <span style={{ fontSize: "28px" }}>🤝</span>
        <div>
          <div style={{ fontSize: "11px", color: "#aaa", letterSpacing: "1px" }}>TEAM CHALLENGE</div>
          <div style={{ fontSize: "15px", fontWeight: "800", color: "#FFD700" }}>
            Everyone works together! +5 points per correct gap for all players.
          </div>
        </div>
      </div>

      {/* Story */}
      <div style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "18px",
        padding: "28px",
        marginBottom: "20px",
      }}>
        <div style={{ fontSize: "12px", color: "#aaa", letterSpacing: "2px", marginBottom: "14px" }}>
          📖 COMPLETE THE STORY — choose a modal verb for each gap
        </div>
        <h3 style={{ color: "#FFD700", margin: "0 0 16px", fontSize: "20px" }}>"{story.title}"</h3>
        <div style={{ fontSize: "clamp(14px, 2vw, 17px)", lineHeight: "2.5", color: "#eee" }}>
          {parts.map((part, i) => {
            if (!part.isGap) {
              return <span key={i}>{part.text}</span>;
            }
            const gapId = part.gapId;
            const gap = gaps[gapId];
            const selected = storyAnswers[gapId];
            const filled = selected !== undefined;

            if (storySubmitted) {
              const correct = isGapCorrect(gapId);
              return (
                <span key={i} style={{
                  display: "inline-block",
                  padding: "2px 10px",
                  borderRadius: "6px",
                  fontWeight: "800",
                  background: correct ? "rgba(0,200,150,0.2)" : "rgba(255,77,139,0.2)",
                  color: correct ? "#00C896" : "#FF4D8B",
                  border: `1px solid ${correct ? "#00C896" : "#FF4D8B"}`,
                  margin: "0 3px",
                }}>
                  {gap.options[selected !== undefined ? selected : gap.answer]}
                  {!correct && (
                    <span style={{ color: "#aaa", fontWeight: "400", fontSize: "12px" }}>
                      {" → "}{gap.options[gap.answer]}
                    </span>
                  )}
                </span>
              );
            }

            return (
              <select
                key={i}
                value={filled ? selected : ""}
                onChange={(e) => onAnswer(gapId, parseInt(e.target.value))}
                style={{
                  display: "inline-block",
                  padding: "4px 10px",
                  margin: "0 4px",
                  borderRadius: "8px",
                  border: `2px solid ${filled ? "#FFD700" : "rgba(255,255,255,0.3)"}`,
                  background: filled ? "rgba(255,215,0,0.15)" : "rgba(255,255,255,0.08)",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  outline: "none",
                }}
              >
                <option value="" style={{ background: "#1a1a2e" }}>choose...</option>
                {gap.options.map((opt, oi) => (
                  <option key={oi} value={oi} style={{ background: "#1a1a2e" }}>{opt}</option>
                ))}
              </select>
            );
          })}
        </div>
      </div>

      {/* After submit: show team scores */}
      {storySubmitted ? (
        <div style={{ animation: "pop 0.4s ease" }}>
          <div style={{
            background: "rgba(255,215,0,0.1)",
            border: "2px solid rgba(255,215,0,0.4)",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "16px",
          }}>
            <div style={{ fontSize: "18px", fontWeight: "800", color: "#FFD700", marginBottom: "12px" }}>
              🎉 Story Complete! Team Scores:
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {players.map((p) => (
                <div key={p.id} style={{
                  background: `${p.color}22`, border: `2px solid ${p.color}`,
                  borderRadius: "12px", padding: "10px 16px", textAlign: "center",
                }}>
                  <div style={{ fontSize: "22px" }}>{p.emoji}</div>
                  <div style={{ fontWeight: "700", color: p.color, fontSize: "14px" }}>{p.name}</div>
                  <div style={{ fontSize: "20px", fontWeight: "900" }}>{scores[p.id] || 0}</div>
                  {lastGainedScores[p.id] && (
                    <div style={{ color: "#FFD700", fontSize: "12px" }}>+{lastGainedScores[p.id]}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={onNext}
            style={{
              width: "100%", padding: "16px", borderRadius: "14px", border: "none",
              background: "linear-gradient(90deg, #FFD700, #FFA500)",
              color: "#0a0a1a", fontSize: "18px", fontWeight: "900", cursor: "pointer",
            }}
          >
            🏆 SEE FINAL RESULTS!
          </button>
        </div>
      ) : (
        <button
          onClick={onSubmit}
          disabled={filledGaps < totalGaps}
          style={{
            width: "100%", padding: "16px", borderRadius: "14px", border: "none",
            background: filledGaps < totalGaps
              ? "rgba(255,255,255,0.1)"
              : "linear-gradient(90deg, #FFD700, #FFA500)",
            color: filledGaps < totalGaps ? "#555" : "#0a0a1a",
            fontSize: "16px", fontWeight: "900",
            cursor: filledGaps < totalGaps ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
        >
          {filledGaps < totalGaps
            ? `Fill in all gaps (${filledGaps}/${totalGaps} done)`
            : "⚡ CHECK ANSWERS!"}
        </button>
      )}
    </div>
  );
}

// ============================================================
// ROUND COMPLETE SCREEN
// ============================================================
function RoundCompleteScreen({ round, scores, sortedPlayers, isLastRound, onNext }) {
  return (
    <div style={{
      padding: "40px 20px", maxWidth: "600px", margin: "0 auto",
      textAlign: "center", animation: "pop 0.5s ease",
    }}>
      <div style={{ fontSize: "70px", marginBottom: "10px" }}>🎉</div>
      <h2 style={{ color: round.color, fontSize: "28px", margin: "0 0 6px" }}>Round Complete!</h2>
      <div style={{ color: "#aaa", marginBottom: "28px" }}>{round.name} — Well done everyone!</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
        {sortedPlayers.map((p, i) => (
          <div key={p.id} style={{
            display: "flex", alignItems: "center", gap: "14px",
            background: `${p.color}15`,
            border: `2px solid ${i === 0 ? "#FFD700" : p.color + "55"}`,
            borderRadius: "14px", padding: "12px 18px",
          }}>
            <span style={{ fontSize: "22px", minWidth: "30px" }}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}
            </span>
            <span style={{ fontSize: "24px" }}>{p.emoji}</span>
            <span style={{ flex: 1, fontWeight: "700", textAlign: "left" }}>{p.name}</span>
            <span style={{ fontSize: "22px", fontWeight: "900", color: p.color }}>{scores[p.id] || 0} pts</span>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        style={{
          padding: "16px 40px", borderRadius: "14px", border: "none",
          background: isLastRound
            ? "linear-gradient(90deg, #FFD700, #FFA500)"
            : `linear-gradient(90deg, ${round.color}, ${round.color}aa)`,
          color: isLastRound ? "#0a0a1a" : "#fff",
          fontSize: "18px", fontWeight: "900", cursor: "pointer",
        }}
      >
        {isLastRound ? "🏆 FINAL RESULTS!" : "▶ NEXT ROUND"}
      </button>
    </div>
  );
}

// ============================================================
// RESULTS SCREEN
// ============================================================
function ResultsScreen({ players, scores, sortedPlayers, onRestart }) {
  const winner = sortedPlayers[0];
  const medals = ["🥇", "🥈", "🥉"];
  const titles = ["Stadium Champion! 🏆", "Silver Star ⭐", "Bronze Legend 🎖️"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a, #0d1f2d, #1a0a00)",
      padding: "30px 20px",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
      textAlign: "center",
    }}>
      <div style={{ marginBottom: "30px", animation: "pop 0.6s ease" }}>
        <div style={{ fontSize: "70px", animation: "glow 2s ease infinite" }}>🏆</div>
        <h1 style={{
          fontSize: "clamp(22px, 4vw, 40px)",
          background: "linear-gradient(90deg, #FFD700, #FFA500)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: "8px 0",
          fontWeight: "900",
        }}>FINAL STANDINGS</h1>
        <div style={{ color: "#aaa", fontSize: "14px", letterSpacing: "2px" }}>
          STADIUM CHALLENGE — MODAL VERBS EDITION
        </div>
      </div>

      {/* Winner highlight */}
      <div style={{
        background: "rgba(255,215,0,0.1)",
        border: "3px solid #FFD700",
        borderRadius: "20px",
        padding: "20px",
        maxWidth: "380px",
        margin: "0 auto 24px",
        animation: "glow 2s ease infinite",
      }}>
        <div style={{ fontSize: "40px" }}>{winner.emoji}</div>
        <div style={{ fontSize: "24px", fontWeight: "900", color: "#FFD700" }}>{winner.name}</div>
        <div style={{ color: "#aaa", fontSize: "13px", marginBottom: "6px" }}>STADIUM CHAMPION</div>
        <div style={{ fontSize: "36px", fontWeight: "900" }}>{scores[winner.id] || 0} PTS</div>
      </div>

      {/* All players */}
      <div style={{ maxWidth: "500px", margin: "0 auto 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {sortedPlayers.map((p, i) => (
          <div key={p.id} style={{
            display: "flex", alignItems: "center", gap: "14px",
            background: `${p.color}15`, border: `2px solid ${p.color}55`,
            borderRadius: "14px", padding: "12px 18px",
          }}>
            <span style={{ fontSize: "22px", minWidth: "30px" }}>{medals[i] || `${i + 1}.`}</span>
            <span style={{ fontSize: "24px" }}>{p.emoji}</span>
            <div style={{ flex: 1, textAlign: "left" }}>
              <div style={{ fontWeight: "700" }}>{p.name}</div>
              <div style={{ fontSize: "11px", color: "#888" }}>{i < 3 ? titles[i] : "Great effort! 🌟"}</div>
            </div>
            <span style={{ fontSize: "20px", fontWeight: "900", color: p.color }}>{scores[p.id] || 0}</span>
          </div>
        ))}
      </div>

      {/* Modal verb recap */}
      <div style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "18px",
        padding: "20px",
        maxWidth: "500px",
        margin: "0 auto 28px",
        textAlign: "left",
      }}>
        <div style={{ fontSize: "13px", color: "#aaa", letterSpacing: "2px", marginBottom: "14px", textAlign: "center" }}>
          🧠 WHAT YOU PRACTISED TODAY
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {[
            { modal: "CAN / COULD", use: "Ability & Past ability", ex: "She can run fast. He couldn't swim at age 5." },
            { modal: "SHOULD / MUST", use: "Advice & Obligation", ex: "You should practise. Players must follow rules." },
            { modal: "MIGHT / MAY", use: "Possibility", ex: "It might rain. She may win the medal." },
            { modal: "MUSTN'T", use: "Prohibition (not allowed!)", ex: "Players mustn't cheat. You mustn't give up!" },
          ].map((item, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.05)", borderRadius: "10px", padding: "12px",
            }}>
              <div style={{ fontWeight: "800", color: "#FFD700", marginBottom: "2px" }}>{item.modal}</div>
              <div style={{ fontSize: "12px", color: "#aaa", marginBottom: "4px" }}>{item.use}</div>
              <div style={{ fontSize: "13px", color: "#ddd", fontStyle: "italic" }}>{item.ex}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        style={{
          padding: "16px 40px", borderRadius: "14px", border: "none",
          background: "linear-gradient(90deg, #00C896, #00A878)",
          color: "#fff", fontSize: "18px", fontWeight: "900", cursor: "pointer", letterSpacing: "1px",
        }}
      >
        🔄 PLAY AGAIN
      </button>

      <style>{`
        @keyframes pop{0%{transform:scale(0.8);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes glow{0%,100%{box-shadow:0 0 10px rgba(255,215,0,0.3)}50%{box-shadow:0 0 40px rgba(255,215,0,0.7)}}
      `}</style>
    </div>
  );
}
