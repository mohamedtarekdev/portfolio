export default function Loading({ pending, failed, onRetry }) {
    if (pending) return <p className="section-message" role="status">Loading…</p>;
    if (!failed) return null;

    return (
        <p className="section-message" role="status">
            This section is temporarily unavailable.
            {onRetry && <> <button type="button" onClick={onRetry}>Try again</button></>}
        </p>
    );
}
