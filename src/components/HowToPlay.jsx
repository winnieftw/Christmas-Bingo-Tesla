import React, { useEffect, useRef, useState } from 'react';
import './how-to-play.css';

const patterns = [
    { name: 'Horizontal', cells: [4, 5, 6, 7] },
    { name: 'Vertical', cells: [2, 6, 10, 14] },
    { name: 'Diagonal', cells: [0, 5, 10, 15] },
];
const icons = ['🎅','🎄','❄️','🦌','⛄','🎁','🍬','🔔','⭐','🧦','🍪','🧝','🛷','🧤','🧣','☕'];

export default function HowToPlay({ onClose, onPlay, onPlayRequest, inGame }) {
    const [pattern, setPattern] = useState(0);
    const [closing, setClosing] = useState(false);
    const dialog = useRef(null);
    const closeTimer = useRef(null);
    const closingRef = useRef(false);
    const actions = useRef({ onClose, onPlay });
    actions.current = { onClose, onPlay };
    function dismiss(play = false) {
        if (closingRef.current) return;
        closingRef.current = true;
        if (play && !inGame) onPlayRequest();
        setClosing(true);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        closeTimer.current = setTimeout(() => {
            if (play) actions.current.onPlay();
            else actions.current.onClose();
        }, reduced ? 0 : 280);
    }
    useEffect(() => {
        const previous = document.activeElement;
        dialog.current?.focus();
        function key(e) {
            if (e.key === 'Escape') { e.preventDefault(); dismiss(); }
            if (e.key === 'Tab') {
                const controls = [...(dialog.current?.querySelectorAll('button:not(:disabled)') || [])];
                if (!controls.length) return;
                const first = controls[0], last = controls.at(-1);
                if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        }
        document.addEventListener('keydown', key);
        return () => { document.removeEventListener('keydown', key); clearTimeout(closeTimer.current); previous?.focus(); };
    }, []);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setInterval(() => setPattern(p => (p + 1) % patterns.length), 4300);
        return () => clearInterval(timer);
    }, []);
    return (
        <div className={`rules-overlay ${closing ? 'rules-leaving' : ''}`} onClick={() => dismiss()}>
            <section className="rules-board" ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="rules-title" onClick={e => e.stopPropagation()}>
                <div className="rules-paper">
                    <div className="rules-clip" aria-hidden="true" />
                    <svg className="rules-holly" viewBox="0 0 110 90" aria-hidden="true">
                        <g fill="#286044"><path d="M53 48 15 45 25 35 8 20 28 22 30 5 43 24 54 19Z"/><path d="M58 43 52 13 65 20 73 2 79 20 95 15 88 35 103 39 76 49Z"/><path d="M52 53 26 46 12 57 23 64 13 80 34 74 42 84 55 66Z"/></g>
                        <g stroke="#b8c78a" strokeWidth="1.5" fill="none"><path d="M53 48 22 22M58 43 75 12M50 54 23 69"/></g>
                        <g fill="#bd2032" stroke="#f5b7a7" strokeWidth="1.5"><circle cx="56" cy="49" r="10"/><circle cx="72" cy="53" r="9"/><circle cx="61" cy="65" r="9"/></g>
                    </svg>
                    <button className="rules-close" aria-label="Close instructions" onClick={() => dismiss()}>×</button>
                    <div className="rules-holes" aria-hidden="true"><i/><i/><i/></div>
                    <h2 id="rules-title">How <em>to play</em></h2>
                    <div className="rules-body">
                        <div className="rules-steps">
                            <p style={{'--step':0}}><span>1</span><strong>Get your 4×4 card. The organizer pulls the lever to reveal a Christmas item.</strong></p>
                            <p style={{'--step':1}}><span>2</span><strong>If the item matches your card, place a sticker on that square.</strong></p>
                            <p style={{'--step':2}}><span>3</span><strong>Complete four squares in a row — horizontally, vertically, or diagonally — and shout BINGO!</strong></p>
                            <p className="rules-verification" style={{'--step':3}}>The organizer checks your card ID and all four squares against the called items. Multiple valid winners can tie.</p>
                        </div>
                        <div className="rules-demo">
                            <div className="rules-demo-kicker">Four in a Row</div>
                            <div className="rules-demo-grid" key={pattern} aria-label={`${patterns[pattern].name} winning pattern`}>
                                {icons.map((icon,i) => <div key={i} className={patterns[pattern].cells.includes(i) ? 'rules-cell marked' : 'rules-cell'} style={{'--mark':patterns[pattern].cells.indexOf(i)}}>{icon}{patterns[pattern].cells.includes(i) && <span aria-hidden="true">✓</span>}</div>)}
                            </div>
                            <div className="rules-pattern">{patterns[pattern].name} bingo!</div>
                            <div className="rules-pattern-buttons">{patterns.map((p,i) => <button key={p.name} aria-pressed={i===pattern} onClick={() => setPattern(i)}>{p.name}</button>)}</div>
                        </div>
                    </div>
                    <div className="rules-footer"><button onClick={() => dismiss()}>← Back</button><button className="rules-play" onClick={() => dismiss(true)}>{inGame ? 'Continue game' : 'Let’s play!'} ▶</button></div>
                    <div className="rules-decor" aria-hidden="true">✦ 🎁 🎄</div>
                </div>
            </section>
        </div>
    );
}
