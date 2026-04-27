import { BookOpen } from "lucide-react";

export function ActiveClasses() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <div className="bg-purple-100 p-1.5 rounded-lg">
            <BookOpen size={18} className="text-purple-600" />
          </div>
          <h2 className="font-bold text-lg">Active Classes</h2>
        </div>
        <span className="bg-indigo-400 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
          0 Classes
        </span>
      </div>
      <div className="bg-white border-2 border-dashed border-gray-100 rounded-[2.5rem] py-16 text-center space-y-4">
        <div className="bg-gray-50 w-12 h-12 mx-auto rounded-xl flex items-center justify-center">
          <BookOpen className="text-gray-300" />
        </div>
        <div className="max-w-50 mx-auto">
          <h3 className="font-bold text-gray-800">No active classes</h3>
          <p className="text-gray-400 text-xs mt-1">
            Start learning by joining a class or waiting for your teacher 🚀
          </p>
        </div>
      </div>
    </div>
  );
}
