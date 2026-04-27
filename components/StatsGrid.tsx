import { GraduationCap } from "lucide-react";

export function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        {
          label: "TOTAL CLASSES",
          val: 0,
          icon: <GraduationCap className="text-white" />,
          color: "bg-indigo-400",
        },
        {
          label: "STUDY PLANS",
          val: 0,
          icon: <span className="text-white text-xl">✨</span>,
          color: "bg-pink-400",
        },
      ].map((card, i) => (
        <div
          key={i}
          className="bg-white p-5 rounded-4xl shadow-sm flex items-center justify-between"
        >
          <div>
            <p className="text-[10px] font-bold text-gray-400 tracking-wider">
              {card.label}
            </p>
            <p className="text-3xl font-bold">{card.val}</p>
          </div>
          <div
            className={`${card.color} p-2 rounded-2xl shadow-lg shadow-indigo-100`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
