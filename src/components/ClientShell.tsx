"use client";

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ParticleBackground from "./ParticleBackground";

export default function ClientShell({ children }: { children: ReactNode }) {
  return (
    <>
      <ParticleBackground />
      <Sidebar />
      <div className="ml-[240px] flex flex-col min-h-screen relative z-10 transition-all duration-300">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </>
  );
}
