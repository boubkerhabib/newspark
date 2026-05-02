const challenges = [
  { id: 1, category: "Creative", title: "6-word story", description: "Write a story in 6 words." },
  { id: 2, category: "Well-being", title: "Meditate", description: "Meditate for 5 minutes." },
  { id: 3, category: "Social", title: "Call a friend", description: "Call someone you miss." },
];

// Générer jusqu’à 30 défis
for (let i = 4; i <= 30; i++) {
  challenges.push({
    id: i,
    category: ["Creative", "Well-being", "Social"][i % 3],
    title: `Challenge ${i}`,
    description: `Do something useful ${i}`,
  });
}

export default challenges;