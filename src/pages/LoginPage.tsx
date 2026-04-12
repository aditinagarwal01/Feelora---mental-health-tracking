import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Particles from "../components/Particles";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem("feelora_user", username);
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen page-gradient flex items-center justify-center relative overflow-hidden">
      <div className="float-blob w-96 h-96 bg-glow top-[10%] left-[10%]" />
      <div className="float-blob w-72 h-72 bg-glow-accent bottom-[10%] right-[10%]" />
      <Particles count={15} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-strong p-10 w-full max-w-md relative z-10"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome to <span className="text-primary glow-text">Feelora</span> 💙
        </h1>
        <p className="text-muted-foreground text-center text-sm mb-8">
          Your safe space for emotional wellness
        </p>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-secondary/50 border border-glass-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-secondary/50 border border-glass-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
          </div>
          <button type="submit" className="w-full glow-btn text-base animate-pulse-glow">
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
