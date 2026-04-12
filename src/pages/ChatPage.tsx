import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

interface Message {
  from: "user" | "ai";
  text: string;
}

const aiResponses: Record<string, string[]> = {
  sad: [
    "I hear you. It's okay to feel sad. 💙",
    "Your sadness is valid. Would you like to talk more about what happened?",
    "Sadness can feel heavy. Take a slow deep breath with me.",
  ],
  anxious: [
    "I'm here with you. Let's slow down together. 🌿",
    "Anxiety can be overwhelming. Try naming 5 things you can see right now.",
    "You are safe in this moment. Breathe in for 4, hold for 4, breathe out for 4.",
  ],
  stressed: [
    "You're carrying a lot. It's okay to put some of it down. 🫂",
    "Let's focus on just this moment. What's one small thing you can do for yourself?",
    "Stress is your body saying it cares. Let's channel that energy gently.",
  ],
  lonely: [
    "You're not alone right now — I'm here. 💫",
    "Loneliness is hard. Reaching out like this takes courage.",
    "Connection starts with one step. You've already taken it by being here.",
  ],
  angry: [
    "Anger is a powerful emotion. It means something matters to you. 🔥",
    "Take a moment. Breathe. Your feelings are completely valid.",
    "Would you like to explore what triggered this feeling?",
  ],
  overthinking: [
    "Your mind is working hard. Let's give it a gentle rest. 🧠",
    "Not every thought needs to be solved right now.",
    "Try this: focus on your breath for 30 seconds. Just breathe.",
  ],
  happy: [
    "That's wonderful to hear! 🌻 What brought you this joy?",
    "Happiness looks beautiful on you. Savor this moment!",
  ],
  help: [
    "I'm here for you. You can tell me how you're feeling — sad, anxious, stressed, angry, or anything else. 💙",
  ],
};

const defaultResponses = [
  "Thank you for sharing. Your feelings matter. 💙",
  "I'm here with you. Would you like to tell me more?",
  "Every emotion is valid. Take your time.",
  "I'm listening. You're safe here. 🌿",
];

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  for (const [keyword, replies] of Object.entries(aiResponses)) {
    if (lower.includes(keyword)) {
      return replies[Math.floor(Math.random() * replies.length)];
    }
  }
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { from: "ai", text: "Hi there 💙 I'm Feelora AI. This is a safe space. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getAIResponse(userMsg.text);
      setMessages((prev) => [...prev, { from: "ai", text: reply }]);
      setTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Feelora AI Support <span className="text-primary">💙</span></h1>
          <p className="text-muted-foreground text-sm">A safe space to express your feelings</p>
        </div>

        <div className="glass-strong p-6 h-[55vh] overflow-y-auto space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm ${
                  msg.from === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-secondary text-secondary-foreground rounded-bl-md"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-secondary text-secondary-foreground px-4 py-3 rounded-2xl rounded-bl-md text-sm flex gap-1">
                <span className="animate-bounce" style={{ animationDelay: "0ms" }}>•</span>
                <span className="animate-bounce" style={{ animationDelay: "150ms" }}>•</span>
                <span className="animate-bounce" style={{ animationDelay: "300ms" }}>•</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type how you're feeling…"
            className="flex-1 bg-secondary/50 border border-glass-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
          />
          <button onClick={sendMessage} className="glow-btn">
            Send
          </button>
        </div>
      </motion.div>
    </PageLayout>
  );
};

export default ChatPage;
