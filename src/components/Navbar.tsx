import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  { to: "/home", label: "Home" },
  { to: "/garden", label: "Garden" },
  { to: "/history", label: "History" },
  { to: "/analysis", label: "Analysis" },
  { to: "/chat", label: "Chat" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 nav-pill"
    >
      <Link to="/home" className="text-primary font-bold text-lg tracking-tight mr-2">
        Feelora 🌿
      </Link>
      <div className="flex items-center gap-1">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              pathname === l.to
                ? "bg-primary/20 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;
