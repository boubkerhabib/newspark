import HistoryItem from "./HistoryItem";

export default function HistoryList({ history, filter }) {
  const filtered =
    filter === "All"
      ? history
      : history.filter((item) => item.category === filter);

  return (
    <div className="history">
      <h3>History</h3>
      {filtered.map((item) => (
        <HistoryItem key={item.id + item.date} item={item} />
      ))}
    </div>
  );
}