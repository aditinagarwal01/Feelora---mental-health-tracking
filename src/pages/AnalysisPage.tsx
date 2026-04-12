import { useMemo } from "react";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const suggestions: Record<string, { validation: string; suggestion: string; icon: string }> = {
  happy: { validation: "Your joy is contagious! Keep spreading positivity.", suggestion: "Try journaling what made you happy today.", icon: "🌻" },
  calm: { validation: "Inner peace is your superpower.", suggestion: "Try 5 minutes of guided meditation to deepen this calm.", icon: "🧘" },
  sad: { validation: "Sadness is part of being human. It shows you care deeply.", suggestion: "Write a letter to yourself with compassion. Try box breathing (4-4-4-4).", icon: "💙" },
  anxious: { validation: "Anxiety means your mind is trying to protect you.", suggestion: "Try the 5-4-3-2-1 grounding technique. Name 5 things you can see.", icon: "🌿" },
  angry: { validation: "Anger is a valid emotion. It tells you something matters.", suggestion: "Try progressive muscle relaxation or a brisk walk.", icon: "🔥" },
  stressed: { validation: "You're handling more than you realize. Give yourself credit.", suggestion: "Break tasks into smaller steps. Take a 2-minute breathing break.", icon: "🫂" },
  lonely: { validation: "Feeling lonely doesn't mean you're alone.", suggestion: "Reach out to one person today, even with a simple message.", icon: "💫" },
};

const AnalysisPage = () => {
  const history = JSON.parse(localStorage.getItem("feelora_history") || "[]");

  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    history.forEach((e: { mood: string }) => {
      counts[e.mood] = (counts[e.mood] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a);
    return { counts, sorted, total: history.length };
  }, [history]);

  const topMood = stats.sorted[0]?.[0] || "";
  const s = suggestions[topMood] || suggestions.calm;

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Mood <span className="text-primary glow-text">Analysis</span> 📊</h1>
          <p className="text-muted-foreground">Insights into your emotional patterns.</p>
        </div>

        {stats.total === 0 ? (
          <div className="glass-strong p-12 text-center">
            <p className="text-5xl mb-4">📊</p>
            <p className="text-muted-foreground">Start logging moods on the Home page to see your analysis.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Mood Breakdown */}
            <div className="glass p-8 space-y-4">
              <h2 className="text-lg font-semibold text-primary">Mood Breakdown</h2>
              {stats.sorted.map(([mood, count]) => (
                <div key={mood} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize text-foreground">{mood}</span>
                    <span className="text-muted-foreground">{count} entries</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / stats.total) * 100}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Detected Mood */}
            <div className="glass p-8 text-center space-y-4">
              <p className="text-6xl">{s.icon}</p>
              <h2 className="text-lg font-semibold">Dominant Mood: <span className="text-primary capitalize">{topMood}</span></h2>
              <p className="text-muted-foreground text-sm">{stats.total} total entries logged</p>
            </div>

            {/* Validation */}
            <div className="glass p-8 space-y-3">
              <h2 className="text-lg font-semibold text-primary">Emotional Validation 💙</h2>
              <p className="text-foreground/80">{s.validation}</p>
            </div>

            {/* Suggestions */}
            <div className="glass p-8 space-y-3">
              <h2 className="text-lg font-semibold text-primary">Wellness Suggestions 🌿</h2>
              <p className="text-foreground/80">{s.suggestion}</p>
            </div>
          </div>
        )}
      </motion.div>
    </PageLayout>
  );
};

export default AnalysisPage;
