export default function BackgroundEffects() {
  return (
    <>
      {/* Main Gradient */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-blue-50 via-white to-sky-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

      {/* Top Left Glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/10 -z-10" />

      {/* Bottom Right Glow */}
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl dark:bg-cyan-500/10 -z-10" />

      {/* Center Glow */}
      <div className="absolute top-1/3 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-sky-300/10 blur-3xl dark:bg-sky-500/10 -z-10" />
    </>
  );
}