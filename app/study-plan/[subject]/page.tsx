// app/study-plan/[subject]/page.tsx
import { ChevronLeft, Sparkles, CheckCircle2, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function StudyPlanPage() {
  const days = [
    {
      id: "01",
      title: "Day 1",
      tasks: [
        "Review JavaScript ES6 essentials",
        "Understand What is React and Why?",
        "Set up a basic React project",
      ],
    },
    {
      id: "02",
      title: "Day 2",
      tasks: [
        "Learn JSX syntax rules",
        "Create your first functional component",
        "Practice nesting components",
      ],
    },
    // ... add more days
  ];

  return (
    <main className="min-h-screen bg-[#fbfaff] pb-10">
      {/* Header Navigation */}
      <div className="max-w-md mx-auto p-4 flex justify-between items-center text-gray-500">
        <Link
          href="/"
          className="flex items-center gap-1 text-xs bg-white px-3 py-1.5 rounded-full shadow-sm border"
        >
          <ChevronLeft size={14} /> BACK TO DASHBOARD
        </Link>
        <div className="flex items-center gap-1 text-xs font-bold text-purple-600">
          <Sparkles size={14} /> ACTIVE PLANS
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4">
        {/* Course Title Card */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm mb-6 flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-2xl">
            <PlayCircle className="text-purple-600" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black italic">React</h1>
            <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-md text-gray-500 font-bold uppercase tracking-tighter">
              7 Day Plan
            </span>
          </div>
        </div>

        {/* Timeline of Cards */}
        <div className="space-y-6 relative">
          {/* This creates the vertical line connecting cards */}
          <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-gray-100 -z-10" />

          {days.map((day, index) => (
            <div
              key={day.id}
              className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-50/50"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4 items-center">
                  <div className="bg-[#6366f1] text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                    {day.id}
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                      TIMELINE
                    </p>
                    <p className="font-bold text-gray-800">{day.title}</p>
                  </div>
                </div>
                <div className="w-5 h-5 border-2 border-gray-200 rounded-full" />{" "}
                {/* Checkbox */}
              </div>

              <ul className="space-y-4 mb-6">
                {day.tasks.map((task, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="mt-1 bg-purple-50 p-1 rounded-md">
                      <PlayCircle size={14} className="text-purple-400" />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {task}
                    </p>
                  </li>
                ))}
              </ul>

              <button className="w-full bg-[#0a0a1a] text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-black transition-colors">
                <CheckCircle2 size={16} /> Complete Module
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
