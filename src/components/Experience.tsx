interface Role {
  org: string;
  location: string;
  role: string;
  dates: string;
  bullets: string[];
  upcoming?: boolean;
}

const ROLES: Role[] = [
  {
    org: "Global Alliance for Genomics and Health (GA4GH)",
    location: "Toronto, ON",
    role: "Software Developer — Python, Java, PostgreSQL",
    dates: "Jan – Apr 2027",
    upcoming: true,
    bullets: [
      "Building reference implementations of GA4GH standards, including REST APIs and web services backed by PostgreSQL, exchanging structured JSON with client applications and versioning the codebase in Git/GitHub.",
      "Supporting testbeds and testing frameworks for GA4GH standards, employing continuous integration and automated testing, and writing documentation so other developers can readily use the implementations.",
    ],
  },
  {
    org: "Cognixion",
    location: "Toronto, ON",
    role: "EEG Signal Processing and Data Modeling — Python, Java, Unity",
    dates: "May – Aug 2026",
    bullets: [
      "Built a real-time signal-processing pipeline in Java that classified muscle-activation (EMG) signals at 95% accuracy with sub-50 ms latency.",
      "Trained LSTM and EEGNet models on 10+ EEG sessions, reaching 92% accuracy, and integrated a Switch BCI HID into a Unity beta app.",
    ],
  },
  {
    org: "BCI Gaming Team — WATOLINK",
    location: "Waterloo, ON",
    role: "Hardware Developer and Researcher — Python, MATLAB, Altium, Emotiv",
    dates: "Jun 2025 – Present",
    bullets: [
      "Engineered a Python data-processing pipeline for EEG data collected via Emotiv Flex, using spatial channel filtering and feature extraction to classify left- vs. right-hand motor imagery.",
      "Researched serial peripheral interface (SPI) communication to inform a PCB prototype.",
    ],
  },
  {
    org: "Pearl Sullivan Engineering IDEAs Clinic",
    location: "Waterloo, ON",
    role: "Engineering Research Assistant — Python, Arduino, SolidWorks, Altium",
    dates: "Sep – Dec 2025",
    bullets: [
      "Built a real-time computer-vision data pipeline for posture analysis, achieving 90% landmark-detection accuracy.",
      "Mentored and coordinated 100+ engineering students through hackathons and design workshops.",
    ],
  },
  {
    org: "Innovate4Good",
    location: "Los Angeles, CA",
    role: "AI Developer — Expo, React Native, Google ML Kit",
    dates: "Jan – Apr 2025",
    bullets: [
      "Built an image-processing pipeline (ROI cropping, noise reduction) that raised accuracy to over 85%, powering an AI-assisted camera in a cross-platform mobile app.",
      "Added Twilio SMS authentication with autofill, cutting onboarding time by 25% and improving sign-in success by 40%.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 px-6 bg-white dark:bg-slate-950 relative overflow-hidden scroll-mt-24">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="text-sm font-bold tracking-[0.25em] uppercase text-purple-600 dark:text-purple-400 mb-3">
            Tour Dates
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 mx-auto rounded-full mt-4"></div>
          <p className="text-gray-600 dark:text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
            Every stop on the tour so far — from EEG signal processing to genomics APIs.
          </p>
        </div>

        <ol className="relative border-l-2 border-purple-200 dark:border-slate-700 ml-2 md:ml-6 space-y-12">
          {ROLES.map((role) => (
            <li key={role.org} className="relative pl-8 md:pl-10">
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-gradient-to-r from-purple-600 to-amber-600 ring-4 ring-white dark:ring-slate-950" aria-hidden="true" />
              <div className="bg-purple-50/60 dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    {role.org}
                  </h3>
                  {role.upcoming && (
                    <span className="text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 text-white">
                      Next gig · Upcoming
                    </span>
                  )}
                </div>
                <p className="font-semibold text-purple-700 dark:text-purple-300">{role.role}</p>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 mb-4">
                  {role.dates} · {role.location}
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-slate-300 leading-relaxed">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
