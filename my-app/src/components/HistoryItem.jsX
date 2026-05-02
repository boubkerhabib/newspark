export default function HistoryItem({ item }) {
  return (
    <div className="history-item">
      <strong>{item.title}</strong>
      <p>{item.date} - {item.category}</p>
    </div>
  );
}