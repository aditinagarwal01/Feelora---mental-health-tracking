import { useState } from "react";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const moods = ["😊 Happy", "😌 Calm", "😢 Sad", "😰 Anxious", "😡 Angry"];

const responses: Record<string, string> = {
  happy: "That's wonderful! Keep nurturing that joy. 🌻",
  calm: "A peaceful mind is a powerful mind. Keep breathing. 🧘",
  sad: "It's okay to feel sad. Your feelings are valid and temporary. 💙",
  anxious: "Take a slow deep breath. You are safe right now. 🌿",
  angry: "Anger is a signal. Let's channel it into understanding. 🔥",
  stressed: "You're carrying a lot. Let's lighten that load together. 🫂",
  lonely: "You're not alone. I'm here with you right now. 💫",
  overwhelmed: "One step at a time. You don't have to solve everything today. 🌊",
};

const HomePage = () => {
  const [input, setInput] = useState("");
  const [reflection, setReflection] = useState("");
  const [detectedMood, setDetectedMood] = useState("");

  const analyzeMood = () => {
    const lower = input.toLowerCase();
    let found = "";
    for (const key of Object.keys(responses)) {
      if (lower.includes(key)) {
        found = key;
        break;
      }
    }
    if (found) {
      setDetectedMood(found);
      setReflection(responses[found]);
      // Save to history
      const history = JSON.parse(localStorage.getItem("feelora_history") || "[]");
      history.unshift({ date: new Date().toISOString(), mood: found, text: input, reflection: responses[found] });
      localStorage.setItem("feelora_history", JSON.stringify(history));
    } else {
      setDetectedMood("reflective");
      setReflection("Thank you for sharing. Every feeling matters. Take a moment to breathe. 🌸");
    }
    setInput("");
  };

  const user = localStorage.getItem("feelora_user") || "Friend";

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <div className="text-center mb-4">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="text-primary glow-text">{user}</span> 🌿
          </h1>
          <p className="text-muted-foreground">How are you feeling today?</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Mood Input */}
          <div className="md:col-span-2 glass p-8 space-y-4">
            <h2 className="text-xl font-semibold">Express Yourself</h2>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type how you feel today…"
              rows={4}
              className="w-full bg-secondary/40 border border-glass-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none transition"
            />
            <button onClick={analyzeMood} className="glow-btn">
              Analyze Mood ✨
            </button>
          </div>

          {/* Quick Mood Garden Preview */}
          <div className="glass p-6 flex flex-col items-center justify-center text-center space-y-3">
            <h3 className="text-lg font-semibold text-primary">Mood Garden</h3>
            <div className="flex gap-3 text-3xl">
              {["🌻", "🪷", "🌵", "🌹", "💐"].map((e, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  className="cursor-default"
                >
                  {e}
                </motion.span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Your emotional garden grows with every entry</p>
          </div>
        </div>

        {/* Quick moods */}
        <div className="flex flex-wrap gap-2 justify-center">
          {moods.map((m) => (
            <button
              key={m}
              onClick={() => setInput(m.split(" ")[1])}
              className="glass px-4 py-2 text-sm hover:bg-primary/10 transition-colors cursor-pointer"
            >
              {m}
            </button>
          ))}
        </div>

        {/* Reflection */}
        {reflection && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong p-8 text-center space-y-3"
          >
            <p className="text-xs uppercase tracking-widest text-primary font-semibold">
              Detected: {detectedMood}
            </p>
            <p className="text-lg text-foreground/90">{reflection}</p>
          </motion.div>
        )}
      </motion.div>
    </PageLayout>
  );
};

export default HomePage;
