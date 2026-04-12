import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const features = [
  { icon: "🧠", title: "Mood Analysis", desc: "AI-powered emotional insights based on your daily entries." },
  { icon: "🌿", title: "Mood Garden", desc: "A visual garden that grows and evolves with your emotions." },
  { icon: "💬", title: "AI Support Chat", desc: "A safe conversational space for emotional expression and validation." },
  { icon: "📖", title: "Mood Journal", desc: "Track your emotional journey with a beautiful timeline." },
  { icon: "📊", title: "Wellness Insights", desc: "Personalized suggestions for breathing, journaling, and grounding." },
  { icon: "🔒", title: "Private & Safe", desc: "Your data stays on your device. No accounts required." },
];

const AboutPage = () => (
  <PageLayout>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">
          About <span className="text-primary glow-text">Feelora</span> 🌿
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Feelora is an emotional wellness companion designed to help you understand, express,
          and nurture your feelings. In a world that moves fast, Feelora creates a calm,
          safe space just for you.
        </p>
      </div>

      <div className="glass-strong p-8 text-center max-w-xl mx-auto">
        <h2 className="text-xl font-semibold text-primary mb-3">Our Mission</h2>
        <p className="text-foreground/80 leading-relaxed">
          To make emotional wellness accessible, beautiful, and stigma-free. We believe that
          every emotion deserves to be heard, understood, and honored.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass p-6 text-center space-y-3 hover:border-primary/30 transition-colors"
          >
            <p className="text-4xl">{f.icon}</p>
            <h3 className="font-semibold text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass p-8 text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-xl font-semibold text-primary">Future Scope 🚀</h2>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Real AI-powered therapy sessions</li>
          <li>• Mood-based music and meditation recommendations</li>
          <li>• Community support circles</li>
          <li>• Wearable integration for real-time wellness tracking</li>
        </ul>
      </div>
    </motion.div>
  </PageLayout>
);

export default AboutPage;
