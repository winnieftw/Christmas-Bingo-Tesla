import React, { useEffect, useRef } from "react";
import "./slot-machine.css";

export default function SlotMachine({
    current,
    reel,
    busy,
    called,
    pool,
    items,
    spin,
    onBingo,
    onReset,
    controls,
}) {
    const historyRef = useRef(null);
    useEffect(() => {
        const grid = historyRef.current;
        if (grid && called.length)
            grid.scrollTo({
                top: grid.scrollHeight,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
            });
    }, [called.length]);
    const disabled = busy || !pool.length;
    return (
        <div className="slot-stage">
            <div className="slot-left">
                {controls}
                <div
                    className={`slot-cabinet ${busy ? "slot-active" : current ? "slot-revealed" : ""}`}
                >
                    <div className="slot-crown">
                        <span>✦ NORTH POLE EXPRESS ✦</span>
                        <strong>CHRISTMAS DRAW</strong>
                    </div>
                    <svg
                        className="slot-lights"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        {Array.from({ length: 30 }, (_, i) => {
                            const points = [
                                ...Array.from({ length: 9 }, (_, j) => [
                                    9 + j * 10.25,
                                    2.5,
                                ]),
                                ...Array.from({ length: 6 }, (_, j) => [
                                    97.5,
                                    13 + j * 14.8,
                                ]),
                                ...Array.from({ length: 9 }, (_, j) => [
                                    91 - j * 10.25,
                                    97.5,
                                ]),
                                ...Array.from({ length: 6 }, (_, j) => [
                                    2.5,
                                    87 - j * 14.8,
                                ]),
                            ];
                            return (
                                <circle
                                    key={i}
                                    cx={points[i][0]}
                                    cy={points[i][1]}
                                    r=".85"
                                    style={{ "--i": i }}
                                />
                            );
                        })}
                    </svg>
                    <div className="slot-frame">
                        <div className="slot-label">
                            {busy
                                ? "THE REEL IS TURNING"
                                : current
                                  ? "MARK YOUR BINGO CARD!"
                                  : "YOUR NEXT CHRISTMAS ITEM"}
                        </div>
                        <div
                            className="slot-window"
                            aria-live={busy ? "off" : "polite"}
                        >
                            <span
                                className="slot-guide left"
                                aria-hidden="true"
                            >
                                ▶
                            </span>
                            <span
                                className="slot-guide right"
                                aria-hidden="true"
                            >
                                ◀
                            </span>
                            {busy && reel?.length > 1 ? (
                                <div
                                    className="slot-reel-strip"
                                    style={{
                                        "--reel-count": reel.length,
                                        "--reel-end": `${(-100 * (reel.length - 1)) / reel.length}%`,
                                    }}
                                    aria-hidden="true"
                                >
                                    {reel.map((item, i) => (
                                        <div
                                            className="slot-item slot-reel-cell"
                                            key={i}
                                        >
                                            <span className="slot-icon">
                                                {item.icon}
                                            </span>
                                            <strong>{item.name}</strong>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div
                                    className="slot-item slot-landed"
                                    key={current?.id ?? "ready"}
                                >
                                    <span className="slot-icon">
                                        {current?.icon ?? "🎁"}
                                    </span>
                                    <strong>
                                        {current?.name ?? "Ready to play!"}
                                    </strong>
                                </div>
                            )}
                        </div>
                        <button
                            className="slot-pull"
                            onClick={spin}
                            disabled={disabled}
                        >
                            {busy
                                ? "SPINNING…"
                                : pool.length
                                  ? "PULL THE LEVER"
                                  : "ALL 35 ITEMS CALLED"}
                        </button>
                        <div className="slot-caption">
                            {busy
                                ? "A little Christmas magic…"
                                : "One pull · one unique item"}
                        </div>
                    </div>
                    <div className="slot-lever-mount">
                        <button
                            className={`slot-lever ${busy ? "slot-pulled" : ""}`}
                            aria-label="Pull the slot machine lever"
                            disabled={disabled}
                            onClick={spin}
                        >
                            <span className="slot-rod" />
                            <span className="slot-knob" />
                        </button>
                    </div>
                    <div className="slot-base" aria-hidden="true">
                        ★　★　★
                    </div>
                </div>
                <div className="slot-counter">
                    <strong>{called.length} / 35 called</strong>
                    <progress max="35" value={called.length} />
                    <span>{pool.length} remaining</span>
                </div>
                <div className="slot-actions">
                    <button
                        className="slot-bingo"
                        disabled={busy || !called.length}
                        onClick={onBingo}
                    >
                        ✦ BINGO!
                    </button>
                    <button
                        className="holiday-control control-reset"
                        disabled={busy}
                        onClick={onReset}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                            <path d="M3 3v5h5" />
                        </svg>
                        <span>Reset game</span>
                    </button>
                </div>
            </div>
            <aside className="slot-history">
                <div className="slot-history-heading">
                    <span>THE HOST'S RECORD</span>
                    <h2>Called items</h2>
                    <p>Check the four winning squares against this list.</p>
                </div>
                <div
                    ref={historyRef}
                    className="slot-history-grid"
                    aria-label="All called items"
                >
                    {called.length ? (
                        called.map((id, i) => (
                            <div
                                key={id}
                                className={`slot-history-item ${i === called.length - 1 ? "slot-new" : ""}`}
                            >
                                <small>{String(i + 1).padStart(2, "0")}</small>
                                <span>{items[id].icon}</span>
                                <strong>{items[id].name}</strong>
                            </div>
                        ))
                    ) : (
                        <div className="slot-empty">
                            🎄<p>Pull the lever to begin!</p>
                        </div>
                    )}
                </div>
            </aside>
        </div>
    );
}
