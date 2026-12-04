import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { items, remaining, pick, validHistory } from "./game.mjs";
import "./style.css";
const KEY = "tesla-bingo-v1";
function load() {
    try {
        const v = JSON.parse(localStorage.getItem(KEY));
        return validHistory(v) ? v : [];
    } catch {
        return [];
    }
}
function WinterExtras() {
    return (
        <div className="winter-extras" aria-hidden="true">
            <svg
                className="string-lights"
                viewBox="0 0 1000 80"
                preserveAspectRatio="none"
            >
                <path
                    d="M0 0 Q125 65 250 0 Q375 65 500 0 Q625 65 750 0 Q875 65 1000 0"
                    fill="none"
                    stroke="#31553e"
                    strokeWidth="2"
                />
                {Array.from({ length: 16 }, (_, i) => {
                    let x = (i + 0.5) * (1000 / 16),
                        t = (x % 250) / 250,
                        y = 130 * t * (1 - t);
                    return (
                        <g key={i} transform={`translate(${x} ${y})`}>
                            <rect
                                x="-3"
                                width="6"
                                height="5"
                                rx="1"
                                fill="#31553e"
                            />
                            <ellipse
                                className="string-bulb"
                                cy="10"
                                rx="4.5"
                                ry="7"
                                fill={
                                    [
                                        "#c52b38",
                                        "#d5a13d",
                                        "#38825a",
                                        "#f5db94",
                                    ][i % 4]
                                }
                                style={{ animationDelay: `${i * 0.17}s` }}
                            />
                        </g>
                    );
                })}
            </svg>
            {[
                { left: "2%", size: 35, drop: 65, color: "#b82132" },
                { left: "7%", size: 24, drop: 93, color: "#c99b42" },
                { left: "93%", size: 27, drop: 93, color: "#286044" },
                { left: "98%", size: 35, drop: 60, color: "#b82132" },
            ].map((o, i) => (
                <div
                    key={i}
                    className="hanging"
                    style={{
                        left: o.left,
                        "--drop": `${o.drop}px`,
                        "--size": `${o.size}px`,
                        "--ornament": o.color,
                        animationDelay: `${-i * 0.8}s`,
                    }}
                >
                    <span />
                </div>
            ))}
            <div className="sleigh-flyby">
                <span>✦</span>
                <svg viewBox="0 0 280 70">
                    <g
                        fill="#8f3934"
                        stroke="#8f3934"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                    >
                        <path d="M8 40h52l-8 15H18zM9 60h52q10 0 12-8M18 55v5M49 55v5" />
                        <circle cx="33" cy="24" r="10" />
                        <path d="m22 25 11-19 12 17M20 37q12-20 25 0v7H20z" />
                        {[90, 150, 210].map((x) => (
                            <g key={x} transform={`translate(${x} 0)`}>
                                <ellipse cx="19" cy="38" rx="17" ry="8" />
                                <path
                                    d="M29 38 34 20 43 17 48 22 39 27 36 42M10 43l-9 15m17-14 9 11m1-13 12 12M36 20l-5-12m5 8 8-12M34 12l-8-2m16-2 5 3"
                                    fill="none"
                                    strokeWidth="4"
                                />
                            </g>
                        ))}
                        <path d="M55 32 260 36" fill="none" strokeWidth="1" />
                    </g>
                </svg>
            </div>
        </div>
    );
}
function Snow({ home }) {
    return (
        <div className="snow" aria-hidden="true">
            {Array.from({ length: home ? 67 : 54 }, (_, i) => {
                let layer = i < 30 ? 0 : i < 55 ? 1 : 2;
                return (
                    <span
                        key={i}
                        style={{
                            left: `${(i * 37) % 100}%`,
                            animationDelay: `-${(i * 1.73) % 15}s`,
                            animationDuration: `${home ? [17, 13, 9][layer] + (i % 5) : 6 + (i % 9)}s`,
                            fontSize: `${home ? [4 + (i % 6), 10 + (i % 11), 22 + (i % 14)][layer] : 5 + (i % 6) * 3}px`,
                            opacity: home
                                ? [0.45, 0.7, 0.92][layer]
                                : 0.35 + (i % 5) * 0.13,
                            "--drift": `${(i % 2 ? 1 : -1) * (18 + (i % 5) * 12)}px`,
                        }}
                    >
                        ❄
                    </span>
                );
            })}
        </div>
    );
}
function HolidayDecor() {
    const [spark, setSpark] = useState(0);
    return (
        <div className="holiday-decor" aria-hidden="true">
            <svg className="tree-art" viewBox="0 0 250 330">
                <path d="M111 278h28v44h-28z" fill="#80513b" />
                <g
                    fill="none"
                    stroke="#28543e"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M125 45 81 111 115 76 66 141 129 83 174 142 140 101 185 164 126 118 53 187 103 132 39 215 122 159 195 219 153 163 214 260 136 196 30 272 103 214 54 287 125 241 205 286 157 229 229 286" />
                    <path d="M124 52 104 112 119 99 82 160 125 128 163 181 134 141 184 225 126 184 75 237 119 202 89 270 133 238 173 270" />
                </g>
                <path
                    className="tree-star"
                    d="m125 4 7 20 22 1-17 13 6 21-18-12-18 12 6-21-17-13 22-1z"
                    fill="#cfa44e"
                />
                {[
                    [103, 130],
                    [151, 161],
                    [78, 211],
                    [181, 231],
                    [116, 253],
                    [142, 98],
                    [199, 272],
                    [93, 175],
                    [145, 209],
                    [65, 259],
                    [163, 264],
                    [119, 185],
                    [125, 75],
                ].map(([x, y], i) => (
                    <circle
                        key={i}
                        className="tree-light"
                        cx={x}
                        cy={y}
                        r="5"
                        fill={i % 2 ? "#bc2033" : "#e9b951"}
                        style={{ animationDelay: `${i * 0.24}s` }}
                    />
                ))}
                {/* Presents in front of the Christmas tree */}
                {[
                    [18, 267, 62, 60, "#b91f32", "#f3d8b5"],
                    [88, 280, 76, 47, "#286044", "#f5b7b2"],
                    [174, 289, 55, 38, "#e9c88d", "#b91f32"],
                ].map(([x, y, w, h, c, r], i) => (
                    <g
                        key={`tree-gift-${i}`}
                        className="gift"
                        style={{ animationDelay: `${i * 0.3}s` }}
                    >
                        <rect x={x} y={y} width={w} height={h} rx="2" fill={c} />
                        <path
                            d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.32}h${w}`}
                            stroke={r}
                            strokeWidth="9"
                        />
                        <path
                            d={`M${x + w / 2} ${y}q-28 -23 -23 -6q5 10 23 6q28 -23 23 -6q-5 10 -23 6`}
                            fill={r}
                        />
                    </g>
                ))}
            </svg>
            <svg
                className="gift-art"
                viewBox="0 0 310 150"
                role="button"
                tabIndex={0}
                aria-label="Open Christmas gift surprise"
                onClick={() => setSpark((v) => v + 1)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSpark((v) => v + 1);
                    }
                }}
            >
                {[
                    [8, 83, 65, 65, "#b91f32", "#f3d8b5"],
                    [78, 33, 87, 115, "#286044", "#f5b7b2"],
                    [170, 66, 95, 82, "#c42435", "#286044"],
                    [240, 105, 65, 43, "#e9c88d", "#b91f32"],
                ].map(([x, y, w, h, c, r], i) => (
                    <g
                        key={i}
                        className="gift"
                        style={{ animationDelay: `${i * 0.13}s` }}
                    >
                        <rect
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            rx="2"
                            fill={c}
                        />
                        <path
                            d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.32}h${w}`}
                            stroke={r}
                            strokeWidth="12"
                        />
                        <path
                            d={`M${x + w / 2} ${y}q-42 -32 -35 -9q8 14 35 9q42 -32 35 -9q-8 14 -35 9`}
                            fill={r}
                        />
                    </g>
                ))}
            </svg>
            {spark > 0 && (
                <div className="gift-sparks" key={spark}>
                    {Array.from({ length: 18 }, (_, i) => (
                        <i
                            key={i}
                            style={{
                                "--x": `${Math.cos(i * 2.4) * 100}px`,
                                "--y": `${-35 - Math.abs(Math.sin(i * 2.4)) * 130}px`,
                                color: ["#c79b39", "#bd2032", "#28543e"][i % 3],
                            }}
                        >
                            ✦
                        </i>
                    ))}
                </div>
            )}
        </div>
    );
}
function App() {
    const [called, setCalled] = useState(load),
        [screen, setScreen] = useState("home"),
        [modal, setModal] = useState(""),
        [busy, setBusy] = useState(false),
        [preview, setPreview] = useState(null),
        [celebrate, setCelebrate] = useState(0),
        [sound, setSound] = useState(false),
        [warning, setWarning] = useState("");
    const lock = useRef(false),
        timer = useRef(null),
        audio = useRef(null),
        history = useRef(called);
    const last = items[called.at(-1)],
        current = busy ? preview : last,
        pool = remaining(called);
    useEffect(() => () => clearTimeout(timer.current), []);
    function save(next) {
        history.current = next;
        setCalled(next);
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
            setWarning("");
        } catch {
            setWarning(
                "Browser storage unavailable — keep this tab open to preserve the game.",
            );
        }
    }
    function tone(f = 600, d = 0.09) {
        if (!sound) return;
        try {
            const a = (audio.current ??= new AudioContext());
            a.resume();
            const o = a.createOscillator(),
                g = a.createGain();
            o.frequency.value = f;
            g.gain.setValueAtTime(0.055, a.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + d);
            o.connect(g);
            g.connect(a.destination);
            o.start();
            o.stop(a.currentTime + d);
        } catch {}
    }
    function spin() {
        if (lock.current || !remaining(history.current).length) return;
        lock.current = true;
        setBusy(true);
        setCelebrate(0);
        const before = history.current.slice(),
            available = remaining(before),
            winner = pick(before),
            start = performance.now();
        tone();
        function tick() {
            const p = (performance.now() - start) / 3000;
            if (p >= 1) {
                save([...before, winner.id]);
                setPreview(null);
                setBusy(false);
                lock.current = false;
                setCelebrate(Date.now());
                tone(880, 0.4);
                return;
            }
            setPreview(available[Math.floor(Math.random() * available.length)]);
            tone(300 + Math.random() * 250, 0.045);
            timer.current = setTimeout(tick, 55 + Math.pow(p, 3) * 290);
        }
        tick();
    }
    function reset() {
        if (lock.current) return;
        save([]);
        setPreview(null);
        setCelebrate(0);
        setModal("");
    }
    async function fullscreen() {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
        } catch {
            setWarning("Full screen is unavailable in this browser.");
        }
    }
    return (
        <main className={screen === "home" ? "home-screen" : "game-screen"}>
            <Snow home={screen === "home"} />
            {screen === "home" && <WinterExtras />}
            <header>
                <span>TESLA · HOLIDAY PARTY</span>
                <button onClick={fullscreen}>⛶ Full screen</button>
            </header>
            <div className="title-group">
                <h1>CHRISTMAS</h1>
                <div className="script">Bingo</div>
            </div>
            {screen === "home" ? (
                <section className="home">
                    <HolidayDecor />
                    <button
                        className="clipboard"
                        onClick={() => setModal("rules")}
                    >
                        <span className="clip-top" />
                        <span className="clip-paper">
                            How to
                            <br />
                            play
                        </span>
                        <span className="clip-hint">CLICK FOR RULES</span>
                    </button>
                    <div className="marquee">
                        <div className="marquee-lights" aria-hidden="true">
                            {Array.from({ length: 32 }, (_, i) => (
                                <i
                                    key={i}
                                    style={{
                                        "--i": i,
                                        left: `${50 + 47 * Math.cos((i / 32) * Math.PI * 2)}%`,
                                        top: `${50 + 43 * Math.sin((i / 32) * Math.PI * 2)}%`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className="marquee-inner">
                            <span className="marquee-kicker">
                                ✦ LET THE HOLIDAY MAGIC BEGIN ✦
                            </span>
                            <button
                                className="primary"
                                onClick={() => setScreen("game")}
                            >
                                {called.length ? "Resume game" : "Start game"}{" "}
                                <span>▶</span>
                            </button>
                            <p>35 Christmas items · 4 in a row</p>
                        </div>
                    </div>
                </section>
            ) : (
                <section className="game">
                    <div className="toolbar">
                        <button
                            disabled={busy}
                            onClick={() => setScreen("home")}
                        >
                            ← Home
                        </button>
                        <button
                            onClick={() => setModal("rules")}
                            disabled={busy}
                        >
                            How to play
                        </button>
                        <button onClick={() => setSound(!sound)}>
                            {sound ? "🔊 Sound on" : "🔇 Sound off"}
                        </button>
                    </div>
                    <div className="game-layout">
                        <div className="machine-wrap">
                            <div className="machine">
                                <div className="bulbs">
                                    {Array.from({ length: 13 }, (_, i) => (
                                        <i
                                            key={i}
                                            style={{
                                                animationDelay: `${i * 0.12}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                                <div className="sign">★ HOLIDAY EXPRESS ★</div>
                                <div
                                    className="window"
                                    aria-live={busy ? "off" : "polite"}
                                >
                                    <div
                                        className={
                                            busy ? "reel rolling" : "reel"
                                        }
                                        key={
                                            busy
                                                ? "rolling"
                                                : (last?.id ?? "initial")
                                        }
                                    >
                                        <div className="symbol">
                                            {current?.icon ?? "🎁"}
                                        </div>
                                        <strong>
                                            {current?.name ?? "Ready to play!"}
                                        </strong>
                                    </div>
                                </div>
                                <button
                                    className="primary"
                                    disabled={busy || !pool.length}
                                    onClick={spin}
                                >
                                    {busy
                                        ? "Spinning…"
                                        : pool.length
                                          ? "Pull the lever"
                                          : "All 35 items called"}
                                </button>
                                <div className="bulbs">
                                    {Array.from({ length: 13 }, (_, i) => (
                                        <i
                                            key={i}
                                            style={{
                                                animationDelay: `${i * 0.12}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                                <button
                                    aria-label="Pull slot machine lever"
                                    className={
                                        "lever " + (busy ? "pulled" : "")
                                    }
                                    disabled={busy || !pool.length}
                                    onClick={spin}
                                >
                                    <span className="rod" />
                                    <span className="knob" />
                                </button>
                            </div>
                            <p className="count">
                                {called.length} called / 35 · {pool.length}{" "}
                                remaining
                            </p>
                            <progress max="35" value={called.length} />
                            <div className="actions">
                                <button
                                    disabled={busy || !called.length}
                                    onClick={() => {
                                        setModal("winner");
                                        setCelebrate(Date.now());
                                    }}
                                >
                                    🎉 BINGO!
                                </button>
                                <button
                                    disabled={busy}
                                    onClick={() => setModal("reset")}
                                >
                                    Reset game
                                </button>
                            </div>
                        </div>
                        <aside>
                            <h2>Called items</h2>
                            <p>Use this record to verify winning cards.</p>
                            <ol>
                                {called.map((id) => (
                                    <li key={id}>
                                        {items[id].icon} {items[id].name}
                                    </li>
                                ))}
                            </ol>
                            {!called.length && <p>No items called yet.</p>}
                        </aside>
                    </div>
                </section>
            )}
            {warning && <p role="status">{warning}</p>}
            {celebrate > 0 && (
                <div className="confetti" key={celebrate} aria-hidden="true">
                    {Array.from({ length: 48 }, (_, i) => (
                        <b
                            key={i}
                            style={{
                                left: `${(i * 37) % 100}%`,
                                background: ["#be2034", "#d1a54b", "#246444"][
                                    i % 3
                                ],
                                animationDelay: `${(i % 8) * 0.05}s`,
                            }}
                        />
                    ))}
                </div>
            )}
            {modal && (
                <div className="overlay" onClick={() => setModal("")}>
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-label={
                            modal === "rules"
                                ? "How to play"
                                : modal === "reset"
                                  ? "Reset game"
                                  : "Bingo celebration"
                        }
                        className="paper"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="close"
                            aria-label="Close"
                            onClick={() => setModal("")}
                        >
                            ×
                        </button>
                        {modal === "rules" ? (
                            <>
                                <h2>
                                    HOW <em>to play</em>
                                </h2>
                                <p>
                                    Give each guest one 4×4 card. The organizer
                                    pulls the lever to reveal a Christmas item.
                                </p>
                                <p>
                                    If the item matches your card, place a
                                    sticker on that square.
                                </p>
                                <p>
                                    Complete any four squares in a horizontal,
                                    vertical or diagonal line and shout BINGO!
                                </p>
                                <p>
                                    Verify the card ID and all four squares
                                    against the called-items record. Multiple
                                    valid winners can tie.
                                </p>
                                <button onClick={() => setModal("")}>
                                    Back
                                </button>
                            </>
                        ) : modal === "reset" ? (
                            <>
                                <h2>Start a new game?</h2>
                                <p>This clears all called items.</p>
                                <button className="primary" onClick={reset}>
                                    Yes, reset
                                </button>{" "}
                                <button onClick={() => setModal("")}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <h2 className="winner">BINGO!</h2>
                                <p>Congratulations! 🎉</p>
                                <p>
                                    Verify the winning card before awarding a
                                    prize.
                                </p>
                                <button
                                    className="primary"
                                    onClick={() => setModal("")}
                                >
                                    Continue game
                                </button>
                            </>
                        )}
                    </section>
                </div>
            )}
        </main>
    );
}
createRoot(document.getElementById("root")).render(<App />);
