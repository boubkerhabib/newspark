import CompletionMessage from "./CompletionMessage";

export default function ChallengeCard({ challenge, onComplete, completed }) {
  const today = new Date().toLocaleDateString();
  const isDone = completed.find((c) => c.date === today);

  return (
    <div className="card">
      <h2>{challenge.title}</h2>
      <p>{challenge.description}</p>
      <span>{challenge.category}</span>

      {!isDone ? (
        <button onClick={onComplete}>Mark as Done</button>
      ) : (
        <CompletionMessage />
      )}
    </div>
  );
}