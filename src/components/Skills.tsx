const GROUPS = [
  {
    title: "Languages",
    icon: "🎸",
    items: ["Python", "SQL (PostgreSQL, SQLite)", "TypeScript", "Java", "C++", "C", "Dart", "Swift"],
  },
  {
    title: "Data & ML",
    icon: "🥁",
    items: ["pandas", "NumPy", "PyTorch", "TensorFlow", "scikit-learn", "Signal processing", "Feature extraction", "EEG / EMG", "LSTM", "EEGNet"],
  },
  {
    title: "Backend & Web",
    icon: "🎹",
    items: ["Flask", "Django", "Node.js", "Express", "React", "React Native", "Expo", "Vue", "Flutter"],
  },
  {
    title: "Tools & Hardware",
    icon: "🎧",
    items: ["MediaPipe", "OpenCV", "Google ML Kit", "Unity", "Android Studio", "Altium", "Emotiv Flex", "SolidWorks"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 px-6 bg-gradient-to-b from-white via-purple-50/30 to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="text-sm font-bold tracking-[0.25em] uppercase text-purple-600 dark:text-purple-400 mb-3">
            Instruments
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
              Setlist
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 mx-auto rounded-full mt-4"></div>
          <p className="text-gray-600 dark:text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
            The instruments I play on every project — languages, data &amp; ML, backend, and hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GROUPS.map((group) => (
            <div
              key={group.title}
              className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl" aria-hidden="true">{group.icon}</span>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="bg-gradient-to-r from-purple-100 via-indigo-100 to-amber-100 dark:from-purple-900/60 dark:via-indigo-900/60 dark:to-amber-900/40 text-purple-900 dark:text-purple-100 text-sm font-medium px-3 py-1.5 rounded-full border border-purple-200 dark:border-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
