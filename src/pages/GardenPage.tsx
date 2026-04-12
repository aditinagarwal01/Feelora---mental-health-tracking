import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const plants = [
  { mood: "Joy", emoji: "🌻", color: "from-yellow-500/20 to-amber-500/10", desc: "Sunflower — radiating warmth and happiness" },
  { mood: "Calm", emoji: "🪷", color: "from-pink-400/20 to-purple-400/10", desc: "Lotus — peace blooming from within" },
  { mood: "Sadness", emoji: "💧", color: "from-blue-500/20 to-cyan-500/10", desc: "Blue Lily — gentle tears water growth" },
  { mood: "Anxiety", emoji: "🌵", color: "from-green-600/20 to-emerald-500/10", desc: "Cactus — resilience through tough times" },
  { mood: "Anger", emoji: "🌹", color: "from-red-500/20 to-rose-500/10", desc: "Red Bloom — passion seeking expression" },
  { mood: "Love", emoji: "💐", color: "from-pink-500/20 to-rose-400/10", desc: "Bouquet — love nurtures everything" },
];

const GardenPage = () => {
  const history = JSON.parse(localStorage.getItem("feelora_history") || "[]");
  const moodCounts: Record<string, number> = {};
  history.forEach((e: { mood: string }) => {
    moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
  });

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Your Mood <span className="text-primary glow-text">Garden</span> 🌿</h1>
          <p className="text-muted-foreground">Each emotion plants a seed. Watch your garden grow.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((p, i) => (
            <motion.div
              key={p.mood}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`glass p-8 text-center space-y-3 cursor-default bg-gradient-to-br ${p.color}`}
            >
              <motion.div
                className="text-6xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
              >
                {p.emoji}
              </motion.div>
              <h3 className="text-lg font-bold text-foreground">{p.mood}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
              {moodCounts[p.mood.toLowerCase()] && (
                <span className="inline-block bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                  {moodCounts[p.mood.toLowerCase()]}× planted
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageLayout>
  );
};

export default GardenPage;
