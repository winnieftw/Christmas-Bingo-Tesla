import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { items, remaining, pick, validHistory } from "./game.mjs";
import "./style.css";
import SlotMachine from "./components/SlotMachine.jsx";
import HowToPlay from "./components/HowToPlay.jsx";
import "./stage-transition.css";
import "./reset-dialog.css";
import "./control-polish.css";
import Celebration from "./components/Celebration.jsx";
import sponsorLogos from "./images/sponsers.png";
import backgroundMusic from "./music/wish-background.mp3";
import bingoApplause from "./sound-fx/Audience-Clapping-Sound-Effects.mp4";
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
function ControlIcon({ name }) {
    const paths = {
        home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/></>,
        sound: <><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,
        mute: <><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="m16 9 6 6m0-6-6 6"/></>,
        expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>,
        shrink: <path d="M3 9h6V3m6 0v6h6M3 15h6v6m12-6h-6v6"/>,
    };
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
function HolidayDecor() {
    const [sparks, setSparks] = useState({});
    const serial = useRef(0);
    function burst(side, event) {
        const target = event.currentTarget;
        const bounds = target.getBoundingClientRect();
        const parent = target.closest(".holiday-decor").getBoundingClientRect();
        const x = bounds.left + bounds.width / 2 - parent.left;
        const y = bounds.top + bounds.height * .45 - parent.top;
        const id = ++serial.current;
        setSparks(old => ({ ...old, [side]: { id, x, y } }));
    }
    function giftKey(side, event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            burst(side, event);
        }
    }
    return (
        <div className="holiday-decor">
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
                <g className="tree-gift-target" role="button" tabIndex={0}
                    aria-label="Open presents beneath the Christmas tree"
                    onClick={e => burst("right", e)}
                    onKeyDown={e => giftKey("right", e)}>
                <rect className="gift-hit-area" x="8" y="250" width="232" height="80" fill="transparent" />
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
                </g>
            </svg>
            <svg
                className="gift-art"
                viewBox="0 0 310 150"
                role="button"
                tabIndex={0}
                aria-label="Open Christmas gift surprise"
                onClick={e => burst("left", e)}
                onKeyDown={e => giftKey("left", e)}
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
            {Object.entries(sparks).map(([side, burst]) => (
                <div className="gift-sparks corner-sparks" key={`${side}-${burst.id}`}
                    aria-hidden="true" style={{ left: burst.x, top: burst.y }}>
                    {Array.from({ length: 26 }, (_, i) => (
                        <i key={i} style={{
                            "--x": `${Math.cos(i * 2.4) * (65 + i % 5 * 14)}px`,
                            "--y": `${-35 - Math.abs(Math.sin(i * 2.4)) * 155}px`,
                            color: ["#c79b39", "#bd2032", "#28543e"][i % 3],
                            fontSize: `${13 + i % 4 * 6}px`,
                        }}>{i % 3 === 0 ? "★" : "✦"}</i>
                    ))}
                </div>
            ))}
        </div>
    );
}
function App() {
    const [called, setCalled] = useState(load),
        [screen, setScreen] = useState("home"),
        [modal, setModal] = useState(""),
        [busy, setBusy] = useState(false),
        [reel, setReel] = useState([]),
        [celebrate, setCelebrate] = useState(null),
        [sound, setSound] = useState(false),
        [musicPlaying, setMusicPlaying] = useState(false),
        [warning, setWarning] = useState("");
    const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));
    useEffect(() => {
        const sync = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", sync);
        return () => document.removeEventListener("fullscreenchange", sync);
    }, []);
    const lock = useRef(false),
        timer = useRef(null),
        audio = useRef(null),
        music = useRef(null),
        applause = useRef(null),
        musicEnabled = useRef(true),
        history = useRef(called);
    const last = items[called.at(-1)],
        current = last,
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
        const before = history.current.slice();
        const available = remaining(before);
        const winner = pick(before);
        const steps = 24;
        const strip = [items[before.at(-1)] ?? { icon: "🎁", name: "Ready to play!" }];
        for (let i = 1; i < steps; i++) {
            strip.push(available[Math.floor(Math.random() * available.length)]);
        }
        strip.push(winner);
        lock.current = true;
        setCelebrate(null);
        setReel(strip);
        setBusy(true);
        const start = performance.now();
        tone(220, .12);
        // Tick schedule follows the same easing curve as the visual reel.
        let tickIndex = 1;
        function tick() {
            const elapsed = performance.now() - start;
            if (elapsed >= 3000) {
                save([...before, winner.id]);
                setBusy(false);
                setReel([]);
                lock.current = false;
                setCelebrate({ type: "item", id: Date.now() });
                tone(880, .35);
                return;
            }
            tone(320 + Math.random() * 150, .045);
            const next = 3000 * (1 - Math.pow(1 - Math.min(tickIndex++ / steps, 1), 1 / 3));
            timer.current = setTimeout(tick, Math.max(10, next - elapsed));
        }
        tick();
    }
    function reset() {
        if (lock.current) return;
        save([]);
        setReel([]);
        setCelebrate(0);
        setModal("");
    }
    async function playMusic() {
        const track = music.current;
        if (!musicEnabled.current || !track.paused) return;
        try {
            await track.play();
        } catch (error) {
            if (error.name !== "AbortError") setWarning("Background music could not be played.");
        }
    }
    function toggleMusic() {
        const track = music.current;
        musicEnabled.current = track.paused;
        if (musicEnabled.current) playMusic();
        else track.pause();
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
        <main className={`home-screen christmas-stage ${screen === "game" ? "is-playing" : "is-home"}`}>
            <Snow home={true} />
            <WinterExtras />
            <header>
                <img
                    className="sponsor-logos"
                    src={sponsorLogos}
                    alt="Tesla Education Group, IB World School and IB Continuum, CIS Member"
                    width={6187}
                    height={1261}
                />
                <div className="header-controls">
                    <button
                        className="holiday-control control-music"
                        aria-label="Background music"
                        aria-pressed={musicPlaying}
                        onClick={toggleMusic}
                    >
                        <ControlIcon name={musicPlaying ? "sound" : "mute"} />
                        <span>{musicPlaying ? "Music on" : "Music off"}</span>
                    </button>
                    <button className="holiday-control control-fullscreen" onClick={fullscreen}>
                        <ControlIcon name={isFullscreen ? "shrink" : "expand"} />
                        <span>{isFullscreen ? "Exit full screen" : "Full screen"}</span>
                    </button>
                </div>
            </header>
            <audio
                ref={music}
                src={backgroundMusic}
                preload="none"
                loop
                onPlay={() => setMusicPlaying(true)}
                onPause={() => setMusicPlaying(false)}
                onError={() => setMusicPlaying(false)}
            />
            <audio ref={applause} src={bingoApplause} preload="none" />
            <div className="title-group">
                <h1>CHRISTMAS</h1>
                <div className="script">Bingo</div>
            </div>
            <div className="stage-body">
                <section className="home">
                    <HolidayDecor />
                    <button
                        className="clipboard"
                        disabled={busy}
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
                    <div className="marquee" aria-hidden={screen === "game"}>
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
                                ✦ Let The Holiday Magic Begin ✦
                            </span>
                            <button
                                className="primary"
                                disabled={screen === "game"}
                                tabIndex={screen === "game" ? -1 : 0}
                                onClick={() => {
                                    playMusic();
                                    setScreen("game");
                                }}
                            >
                                {called.length ? "Resume Game" : "Start Game"}
                            </button>
                            <p>35 Christmas items · 4 in a row</p>
                        </div>
                    </div>
                </section>
                <section
                    className="game stage-game"
                    aria-hidden={screen !== "game"}
                    ref={node => {
                        if (node) node.inert = screen !== "game";
                    }}
                >
                    <SlotMachine
                        controls={
                            <div className="toolbar slot-toolbar">
                                <button
                                    className="holiday-control control-home"
                                    disabled={busy}
                                    onClick={() => setScreen("home")}
                                >
                                    <ControlIcon name="home" />
                                    <span>Home</span>
                                </button>

                                <button
                                    className="mobile-rules holiday-control control-home"
                                    onClick={() => setModal("rules")}
                                    disabled={busy}
                                >
                                    How to play
                                </button>

                                <button
                                    className={`holiday-control control-sound ${
                                        sound ? "sound-active" : ""
                                    }`}
                                    aria-pressed={sound}
                                    onClick={() => {
                                        if (sound) applause.current.pause();
                                        setSound(!sound);
                                    }}
                                >
                                    <ControlIcon name={sound ? "sound" : "mute"} />
                                    <span>{sound ? "Sound on" : "Sound off"}</span>
                                </button>
                            </div>
                        }
                        current={current}
                        reel={reel}
                        busy={busy}
                        called={called}
                        pool={pool}
                        items={items}
                        spin={spin}
                        onBingo={() => {
                            if (sound) {
                                const clip = applause.current;
                                clip.currentTime = 0;
                                clip.play().catch(error => {
                                    if (error.name !== "AbortError") {
                                        setWarning("Bingo applause could not be played.");
                                    }
                                });
                            }
                            setModal("winner");
                            setCelebrate({
                                type: "bingo",
                                id: Date.now()
                            });
                        }}
                        onReset={() => setModal("reset")}
                    />
                </section>
            </div>
            {warning && <p role="status">{warning}</p>}
            {celebrate ? (
                <Celebration
                    key={celebrate.id + celebrate.type}
                    type={celebrate.type}
                />
            ) : null}
            {modal === "rules" && (
                <HowToPlay
                    inGame={screen === "game"}
                    onClose={() => setModal("")}
                    onPlayRequest={playMusic}
                    onPlay={() => { setModal(""); setScreen("game"); }}
                />
            )}
            {modal && modal !== "rules" && (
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
                        className={modal === "reset" ? "paper reset-paper" : "paper"}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="close"
                            aria-label="Close"
                            onClick={() => setModal("")}
                        >
                            ×
                        </button>
                        {modal === "reset" ? (
                            <>
                                <span className="reset-kicker">✦ NORTH POLE EXPRESS ✦</span>
                                <div className="reset-holly" aria-hidden="true">✦</div>
                                <h2>NEW GAME<em>Start fresh?</em></h2>
                                <p className="reset-note">All previously called items will be cleared, and all 35 Christmas items will return to the drawing pool.</p>
                                <div className="reset-actions">
                                    <button onClick={() => setModal("")}>Keep playing</button>
                                    <button className="reset-confirm" onClick={reset}>Yes, reset game</button>
                                </div>
                                <div className="reset-stars" aria-hidden="true">✦ ★ ✦</div>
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
