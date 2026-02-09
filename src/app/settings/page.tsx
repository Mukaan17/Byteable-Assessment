export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Settings</h1>
      <div className="max-w-2xl space-y-8">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white border-b border-[#2F2F2F] pb-2">Firm Profile</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="h-4 bg-white/5 rounded w-20"></div>
              <div className="h-10 bg-white/5 border border-[#2F2F2F] rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-white/5 rounded w-20"></div>
              <div className="h-10 bg-white/5 border border-[#2F2F2F] rounded"></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
