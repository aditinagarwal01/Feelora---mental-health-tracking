import { ReactNode } from "react";
import Navbar from "./Navbar";
import Particles from "./Particles";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen page-gradient relative overflow-hidden">
    <div className="float-blob w-96 h-96 bg-glow top-[-10%] left-[-5%]" />
    <div className="float-blob w-72 h-72 bg-glow-accent bottom-[10%] right-[-5%]" />
    <Particles />
    <Navbar />
    <main className="relative z-10 pt-28 pb-16 px-4 max-w-6xl mx-auto">
      {children}
    </main>
  </div>
);

export default PageLayout;
