import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const activityData = [
  { day: "Mon", steps: 8400, calories: 520 },
  { day: "Tue", steps: 9200, calories: 600 },
  { day: "Wed", steps: 7600, calories: 480 },
  { day: "Thu", steps: 11000, calories: 710 },
  { day: "Fri", steps: 9800, calories: 640 },
  { day: "Sat", steps: 12300, calories: 780 },
  { day: "Sun", steps: 8700, calories: 560 },
];

const workouts = [
  { day: "Mon", workout: "Strength Training", duration: "45 min", calories: 320 },
  { day: "Tue", workout: "HIIT Intervals", duration: "30 min", calories: 410 },
  { day: "Wed", workout: "Yoga Flow", duration: "40 min", calories: 180 },
  { day: "Thu", workout: "Cycling", duration: "50 min", calories: 520 },
  { day: "Fri", workout: "Full Body Circuit", duration: "35 min", calories: 360 },
  { day: "Sat", workout: "Trail Run", duration: "55 min", calories: 600 },
  { day: "Sun", workout: "Mobility + Stretch", duration: "25 min", calories: 140 },
];

const progressRings = [
  { label: "Steps", value: 78, color: "text-amber-400" },
  { label: "Calories", value: 64, color: "text-orange-400" },
  { label: "Water", value: 92, color: "text-yellow-300" },
];

const stats = [
  { label: "Steps", value: "9,842", change: "+6%" },
  { label: "Calories", value: "2,310", change: "+4%" },
  { label: "Distance", value: "6.2 mi", change: "+5%" },
  { label: "Active Minutes", value: "78", change: "+8%" },
];

const Ring = ({ value, label, color }) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-gray-800 bg-gray-900/40 px-6 py-5">
      <div className="relative h-28 w-28">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="10"
            className="text-gray-800"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="10"
            className={color}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-semibold text-gray-100">{value}%</span>
        </div>
      </div>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">Built by Clawb Agency</p>
            <h1 className="text-2xl font-semibold text-orange-400">Fitness Tracker Dashboard</h1>
          </div>
          <div className="rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
            Weekly summary • updated today
          </div>
        </div>
      </header>

      <main className="space-y-8 px-6 py-8">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 px-5 py-4"
            >
              <p className="text-sm text-gray-400">{stat.label}</p>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-2xl font-semibold text-gray-100">{stat.value}</span>
                <span className="text-sm text-amber-300">{stat.change}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-100">Weekly Activity</h2>
                <p className="text-sm text-gray-400">Steps & calories burned</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-orange-400" /> Steps
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-300" /> Calories
                </span>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData} margin={{ left: -10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      borderColor: "#1f2937",
                      color: "#f9fafb",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="steps"
                    stroke="#fb923c"
                    strokeWidth={3}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="calories"
                    stroke="#fbbf24"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
              <h2 className="text-lg font-semibold text-gray-100">Daily Goals</h2>
              <p className="text-sm text-gray-400">Progress toward today’s targets</p>
              <div className="mt-6 grid gap-4">
                {progressRings.map((ring) => (
                  <Ring key={ring.label} {...ring} />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gradient-to-br from-orange-500/20 via-gray-900 to-gray-900 p-6">
              <h3 className="text-lg font-semibold text-orange-300">Coach Notes</h3>
              <p className="mt-3 text-sm text-gray-200">
                You’re on track to hit your weekly distance goal. Prioritize recovery on Sunday
                and keep hydration above 90%.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-100">Workout Log</h2>
              <p className="text-sm text-gray-400">Recent training sessions</p>
            </div>
            <button className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-gray-950">
              Add Workout
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-widest text-gray-500">
                  <th className="py-2">Day</th>
                  <th className="py-2">Workout</th>
                  <th className="py-2">Duration</th>
                  <th className="py-2">Calories</th>
                </tr>
              </thead>
              <tbody>
                {workouts.map((row) => (
                  <tr key={row.day} className="border-t border-gray-800 text-gray-200">
                    <td className="py-3">{row.day}</td>
                    <td className="py-3">{row.workout}</td>
                    <td className="py-3">{row.duration}</td>
                    <td className="py-3">{row.calories}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
