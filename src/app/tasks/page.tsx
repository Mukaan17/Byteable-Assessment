export default function TasksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Tasks</h1>
      <div className="bg-[#262626] border border-[#2F2F2F] rounded-xl divide-y divide-[#2F2F2F]">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-4 flex items-center gap-4">
            <div className="w-5 h-5 border-2 border-[#2F2F2F] rounded"></div>
            <div className="flex-1 h-4 bg-white/5 rounded w-1/3"></div>
            <div className="w-20 h-4 bg-white/5 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
