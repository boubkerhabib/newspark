export default function StreakTracker({ streak, history }) {
  const last7 = [...history].slice(-7);

  return (
    <div className="streak">
      <h3>Streak: {streak} days</h3>
      <div className="dots">
        {Array(7)
          .fill(0)
          .map((_, i) => (
            <span
              key={i}
              className={last7[i] ? "dot active" : "dot"}
            ></span>
          ))}
      </div>
    </div>
  );
}