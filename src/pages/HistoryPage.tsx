import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

interface HistoryEntry {
  date: string;
  mood: string;
  text: string;
  reflection: string;
}

const HistoryPage = () => {
  const history: HistoryEntry[] = JSON.parse(localStorage.getItem("feelora_history") || "[]");

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Mood <span className="text-primary glow-text">Journal</span> 📖</h1>
          <p className="text-muted-foreground">Your emotional journey, beautifully preserved.</p>
        </div>

        {history.length === 0 ? (
          <div className="glass-strong p-12 text-center">
            <p className="text-5xl mb-4">🌱</p>
            <p className="text-muted-foreground">No entries yet. Go to Home and share how you feel to start your journal.</p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-primary/20" />

            <div className="space-y-6">
              {history.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-6 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--glow)/0.5)]" />
                  <div className="glass p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-primary font-semibold uppercase tracking-wider">
                        {entry.mood}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString("en-US", {
                          month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80">"{entry.text}"</p>
                    <p className="text-sm text-muted-foreground italic">{entry.reflection}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </PageLayout>
  );
};

export default HistoryPage;
