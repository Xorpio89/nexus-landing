'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShoppingBag, Video, Cpu, Globe, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      
      {/* Hero Section */}
      <main className="flex flex-col gap-8 row-start-2 items-center text-center max-w-4xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-20 blur-xl rounded-full"></div>
          <span className="relative px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-indigo-300 backdrop-blur-sm">
            System Operational • v1.0.0
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl font-bold tracking-tight text-gradient"
        >
          Orchestrating<br />Intelligence
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Nexus is the operating system for autonomous agents. 
          A unified hub where specialized AI collaborates, executes, and scales your digital empire.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-4 items-center justify-center flex-col sm:flex-row"
        >
          <Link 
            href="https://nexus-dashboard-pied.vercel.app/" 
            className="rounded-full border border-solid border-transparent transition-all flex items-center justify-center bg-primary text-white gap-2 hover:bg-indigo-700 text-sm sm:text-base h-12 px-8 shadow-lg shadow-indigo-500/20"
          >
            Enter Status Console
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a 
            href="https://github.com/Xorpio89/nexus-hub" 
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-solid border-white/10 transition-colors flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 text-sm sm:text-base h-12 px-8"
          >
            View Source
          </a>
        </motion.div>
      </main>

      {/* The Ecosystem Grid */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mt-12"
      >
        <VerticalCard 
          icon={<Video className="w-6 h-6 text-pink-400" />}
          title="Kayla"
          subtitle="Content Production"
          description="Autonomous video editing and social media publishing pipeline."
          status="Active"
          delay={1.1}
        />
        <VerticalCard 
          icon={<ShoppingBag className="w-6 h-6 text-orange-400" />}
          title="Shoppy Kids"
          subtitle="Education"
          description="Gamified task management and financial literacy for children."
          status="Live"
          delay={1.2}
        />
        <VerticalCard 
          icon={<Activity className="w-6 h-6 text-emerald-400" />}
          title="Wach"
          subtitle="Health & Fitness"
          description="Biometric tracking and workout optimization via Flutter."
          status="Beta"
          delay={1.3}
        />
      </motion.section>

      {/* Background Ambience */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-900/10 rounded-full blur-[120px]"></div>
      </div>

    </div>
  );
}

function VerticalCard({ icon, title, subtitle, description, status, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      className="glass-panel p-6 rounded-2xl flex flex-col gap-4 group hover:border-primary/30 transition-colors"
    >
      <div className="flex justify-between items-start">
        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
          {icon}
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border ${status === 'Active' ? 'border-green-500/20 bg-green-500/10 text-green-400' : 'border-white/10 bg-white/5 text-gray-400'}`}>
          {status}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-indigo-300 mb-2">{subtitle}</p>
        <p className="text-sm text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
