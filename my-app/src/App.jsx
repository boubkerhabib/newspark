import { useState, useEffect } from "react";
import challenges from "./data/challenges";
import ChallengeCard from "./components/ChallengeCard";
import StreakTracker from "./components/StreakTracker";
import HistoryList from "./components/HistoryList";
import CategoryFilter from "./components/CategoryFilter";
import "./App.css";

export default function App() {
  const [completed, setCompleted] = useState([]);
  const [filter, setFilter] = useState("All");

  // Charger localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("spark"));
    if (data) setCompleted(data);
  }, []);

  // Sauvegarder localStorage
  useEffect(() => {
    localStorage.setItem("spark", JSON.stringify(completed));
  }, [completed]);

  const todayIndex = new Date().getDate() % challenges.length;
  const todayChallenge = challenges[todayIndex];

  const markDone = () => {
    const today = new Date().toLocaleDateString();
    if (!completed.find((c) => c.date === today)) {
      setCompleted([
        ...completed,
        { ...todayChallenge, date: today }
      ]);
    }
  };

  // STREAK
  const streak = completed.length;

  return (
    <div className="app">
      <h1>Spark ⚡</h1>

      <ChallengeCard
        challenge={todayChallenge}
        onComplete={markDone}
        completed={completed}
      />

      <StreakTracker streak={streak} history={completed} />

      <CategoryFilter filter={filter} setFilter={setFilter} />

      <HistoryList history={completed} filter={filter} />
    </div>
  );
}