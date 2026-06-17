import { TeamBuilder } from "@ui/teambuilder/TeamBuilder";

export default function App() {
  return (
    <div className="min-h-full bg-slate-900 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-lg font-semibold">
            Genshin Energy Calculator
            <span className="ml-2 text-xs font-normal text-slate-500">team builder</span>
          </h1>
        </div>
      </header>
      <main>
        <TeamBuilder />
      </main>
    </div>
  );
}
