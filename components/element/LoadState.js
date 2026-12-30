import Button from "./Button";
import GlassCard from "./GlassCard";

// Placeholder while tasks load, or a retry card when loading failed
function LoadState({ state, onRetry }) {
  if (state === "error") {
    return (
      <GlassCard variant="flat" className="p-10 text-center">
        <p className="font-semibold">Your tasks could not be loaded.</p>
        <Button className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      </GlassCard>
    );
  }

  return (
    <div
      role="status"
      aria-label="Loading tasks"
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {[0, 1, 2, 3].map((i) => (
        <GlassCard key={i} variant="flat" className="h-64 animate-pulse" />
      ))}
    </div>
  );
}

export default LoadState;
