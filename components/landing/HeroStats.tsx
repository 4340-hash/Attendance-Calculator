export default function HeroStats() {
  const stats = [
    { value: "10K+", label: "Students" },
    { value: "99.9%", label: "Accuracy" },
    { value: "24/7", label: "Availability" },
  ];

  return (
    <div className="mt-10 grid grid-cols-3 gap-8">
      {stats.map((stat) => (
        <div key={stat.label}>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {stat.value}
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}