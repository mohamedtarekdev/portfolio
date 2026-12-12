import { useEffect, useState } from 'react';
import character from '../assets/images/mohamed-character.webp';

const sparks = [
    [-38, -17, '✦'], [-28, -32, '+'], [-12, -37, '·'], [11, -34, '✧'],
    [30, -27, '✦'], [39, -9, '+'], [35, 11, '·'], [22, 18, '✧'],
    [-22, 17, '+'], [-33, 9, '✦'],
];
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export default function HeroScene() {
    const [play, setPlay] = useState(0);
    const [paused, setPaused] = useState(false);
    const [boosting, setBoosting] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(reducedMotionQuery).matches);

    useEffect(() => {
        const motionPreference = window.matchMedia(reducedMotionQuery);
        function updateMotionPreference(event) {
            setReducedMotion(event.matches);
            if (event.matches) setBoosting(false);
        }

        motionPreference.addEventListener('change', updateMotionPreference);
        return () => motionPreference.removeEventListener('change', updateMotionPreference);
    }, []);

    function followPointer(event) {
        if (paused || reducedMotion || event.pointerType !== 'mouse') return;

        const scene = event.currentTarget;
        const { left, top, width, height } = scene.getBoundingClientRect();
        scene.style.setProperty('--pointer-x', `${((event.clientX - left) / width - .5) * 24}px`);
        scene.style.setProperty('--pointer-y', `${((event.clientY - top) / height - .5) * 24}px`);
    }

    function resetPointer(event) {
        event.currentTarget.style.removeProperty('--pointer-x');
        event.currentTarget.style.removeProperty('--pointer-y');
    }

    function replay() {
        setBoosting(false);
        setPaused(false);
        setPlay((previous) => previous + 1);
    }

    function toggleMotion() {
        setBoosting(false);
        setPaused((previous) => !previous);
    }

    return (
        <div className="hero-scene" data-paused={paused} data-boosting={boosting} onPointerMove={followPointer} onPointerLeave={resetPointer}>
            <div className="scene-art" key={play}>
                <div className="scene-ripple" aria-hidden="true" />
                <div className="scene-spark scene-spark-top" aria-hidden="true" />
                <div className="scene-spark scene-spark-side" aria-hidden="true" />
                <div className="scene-code scene-prop" aria-hidden="true">
                    <div className="scene-code-window">
                        <div className="scene-window-bar"><i /><i /><i /></div>
                        <div className="scene-code-line"><b>const</b> motion <em>=</em> &#123;</div>
                        <div className="scene-code-line"> &nbsp; y<em>:</em> <strong>-12</strong></div>
                        <div className="scene-code-line">&#125;;</div>
                    </div>
                </div>
                <button
                    type="button"
                    className="scene-character"
                    aria-label="Animate Mohamed’s illustration"
                    disabled={reducedMotion}
                    onClick={() => setBoosting(true)}
                >
                    <img
                        className="scene-avatar"
                        src={character}
                        alt="3D-style illustration of Mohamed Tarek working on a laptop"
                        width="880"
                        height="880"
                        fetchPriority="high"
                    />
                </button>
                <div className="scene-brackets scene-prop" aria-hidden="true">
                    <span>&lt;/&gt;</span>
                </div>
                <div className="scene-cursor scene-prop" aria-hidden="true">
                    <span className="scene-cursor-shape" />
                </div>
                {boosting && (
                    <div className="scene-burst" aria-hidden="true">
                        <span className="scene-burst-ring" onAnimationEnd={() => setBoosting(false)} />
                        {sparks.map(([x, y, glyph]) => (
                            <span className="scene-burst-spark" key={x} style={{ '--fly-x': `${x}cqw`, '--fly-y': `${y}cqw` }}>
                                {glyph}
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <div className="scene-controls">
                <button type="button" onClick={toggleMotion}>
                    {paused ? 'Resume motion' : 'Pause motion'}
                </button>
                <button type="button" onClick={replay} aria-label="Replay hero animation">
                    <span aria-hidden="true">↻</span>
                </button>
            </div>
        </div>
    );
}
