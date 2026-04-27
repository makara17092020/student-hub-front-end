"use client";
import { useState } from "react";
import { Plus, Minus, Sparkles } from "lucide-react";
import Link from "next/link";

const tags = ["React", "Node.js", "UI/UX Design", "Tailwind", "TypeScript"];

export default function AIStudyPlanner() {
  const [hours, setHours] = useState(2);
  const [level, setLevel] = useState("Beginner");

  return (
    <div className="bg-[#212142] text-white p-6 rounded-[2.5rem] shadow-2xl">
      <div className="flex items-center gap-2 mb-8">
        <Sparkles className="text-purple-400" size={20} />
        <h2 className="text-xl font-bold">AI Study Planner</h2>
      </div>

      <div className="space-y-6">
        {/* Experience Level */}
        <section>
          <p className="text-[10px] font-bold text-gray-400 mb-3 tracking-widest uppercase">
            Experience Level
          </p>
          <div className="grid grid-cols-3 gap-2 bg-[#2a2a50] p-1 rounded-2xl">
            {["Beginner", "Intermediate", "Advanced"].map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`py-2.5 rounded-xl text-xs font-medium transition-all ${level === l ? "bg-white text-[#212142]" : "text-gray-400 hover:text-white"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </section>

        {/* Input & Tags */}
        <section>
          <p className="text-[10px] font-bold text-gray-400 mb-3 tracking-widest uppercase">
            What do you want to learn?
          </p>
          <input
            className="w-full bg-[#2a2a50] border border-gray-700/50 rounded-2xl p-4 text-sm focus:ring-1 focus:ring-purple-500 outline-none mb-3"
            placeholder="e.g. Advanced Next.js patterns"
          />
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-[#2a2a50] rounded-full text-[10px] text-gray-300 font-medium border border-gray-700/30 cursor-pointer hover:bg-[#353560]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Hours Selector */}
        <section>
          <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-3 tracking-widest uppercase">
            <span>Hours per day</span>
            <span className="text-purple-400 normal-case font-normal">
              Adjust your daily study time easily
            </span>
          </div>
          <div className="bg-[#2a2a50] p-4 rounded-2xl flex items-center justify-between border border-gray-700/30">
            <button
              onClick={() => setHours(Math.max(1, hours - 1))}
              className="p-3 bg-[#35356a] rounded-xl hover:bg-gray-700"
            >
              <Minus size={16} />
            </button>
            <div className="text-center">
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold">{hours}</span>
                <span className="text-xl font-medium text-gray-400 ml-1">
                  h
                </span>
              </div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">
                daily
              </p>
            </div>
            <button
              onClick={() => setHours(hours + 1)}
              className="p-3 bg-[#35356a] rounded-xl hover:bg-gray-700"
            >
              <Plus size={16} />
            </button>
          </div>
        </section>

        <Link href="/study-plan/react" className="w-full">
          <button className="w-full bg-linear-to-r from-[#9d72ff] to-[#f071ff] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all">
            <Sparkles size={18} /> Generate My Plan{" "}
            <Plus size={18} className="border-2 border-white/30 rounded-full" />
          </button>
        </Link>
      </div>
    </div>
  );
}
