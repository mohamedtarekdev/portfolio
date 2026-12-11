import { useEffect, useRef } from 'react';

function ScrollProgress() {
    const progressRef = useRef(null);

    useEffect(() => {
        let frameId = 0;

        const updateProgress = () => {
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
            }

            frameId = 0;
        };

        const onScroll = () => {
            if (!frameId) frameId = window.requestAnimationFrame(updateProgress);
        };

        updateProgress();
        const resizeObserver = new ResizeObserver(onScroll);
        resizeObserver.observe(document.body);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, []);

    return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}

export default ScrollProgress;
