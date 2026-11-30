import Image from "next/image";
import myProfilePic from '../assets/DavidShim.jpeg';

const COURSEWORK = [
  "Data Structures and Algorithms",
  "Statistics and Experimental Design",
  "Digital Computation",
  "Signal Processing",
  "Linear Algebra",
  "Digital Systems",
];

export default function AboutMe() {
  return (
    <section id="about" className="py-20 md:py-28 px-6 bg-gradient-to-b from-white via-purple-50/30 to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden scroll-mt-24">
      {/* Musical decorative elements */}
      <div className="absolute top-12 right-10 text-purple-200/40 dark:text-purple-500/20 animate-float" aria-hidden="true">
        <span className="text-6xl">♪</span>
      </div>
      <div className="absolute bottom-16 left-8 text-amber-200/40 dark:text-amber-500/20 animate-float" style={{ animationDelay: '0.8s' }} aria-hidden="true">
        <span className="text-5xl">♫</span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-[0.25em] uppercase text-purple-600 dark:text-purple-400 mb-3">
            Liner Notes
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            About{" "}
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Profile Image */}
          <div className="w-56 h-56 md:w-72 md:h-72 relative flex-shrink-0 group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200 via-indigo-200 to-amber-200 dark:from-purple-900 dark:via-indigo-900 dark:to-amber-900 rounded-full transform translate-x-4 translate-y-4 opacity-60 group-hover:opacity-80 transition-opacity duration-300 blur-xl"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl ring-4 ring-purple-100 dark:ring-slate-800 group-hover:ring-purple-200 transition-all duration-300 transform group-hover:scale-105">
              <Image
                src={myProfilePic}
                alt="David's Profile"
                placeholder="blur"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>

          {/* Bio Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Hello, I&apos;m <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">David</span>
            </h3>

            <div className="space-y-4 mb-8 text-gray-700 dark:text-slate-300 text-lg leading-relaxed">
              <p>
                I&apos;m a Biomedical Engineering student at the{" "}
                <span className="font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">University of Waterloo</span>{" "}
                (B.A.Sc., expected April 2028), focused on data engineering and software engineering.
                I build real-time data pipelines and machine-learning systems on large signal datasets —
                from sensor ingestion to low-latency APIs — and backend-powered apps that put those
                models in people&apos;s hands.
              </p>
              <p>
                My work spans EEG and EMG signal processing, brain-computer interfaces, and
                computer vision for health — most recently at Cognixion and with the WATOLINK
                BCI Gaming Team, and next at GA4GH in Toronto.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m likely{" "}
                <span className="font-semibold text-purple-600 dark:text-purple-400">arranging new guitar covers</span>,{" "}
                <span className="font-semibold text-amber-600 dark:text-amber-400">singing</span>, or
                staying active through sports. I believe maintaining a creative and
                active lifestyle keeps my problem-solving skills sharp and my perspective fresh — much like how melody, rhythm, and harmony blend together.
              </p>
            </div>

            {/* Education / Location cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow text-left">
                <span className="block font-bold text-gray-900 dark:text-white mb-1">Education</span>
                <span className="block text-gray-600 dark:text-slate-400">University of Waterloo</span>
                <span className="block text-gray-600 dark:text-slate-400 text-sm mt-1">
                  B.A.Sc. Biomedical Engineering · Apr 2028
                </span>
                <span className="block text-gray-500 dark:text-slate-500 text-sm mt-2">
                  Coursework: {COURSEWORK.join(" · ")}
                </span>
              </div>
              <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow text-left">
                <span className="block font-bold text-gray-900 dark:text-white mb-1">Location</span>
                <span className="block text-gray-600 dark:text-slate-400">Waterloo / Toronto, ON</span>
                <span className="block text-gray-500 dark:text-slate-500 text-sm mt-2">
                  Available for Summer 2027 Data Engineering / SWE co-op.
                </span>
              </div>
            </div>

            {/* Social Links + Resume */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="https://www.linkedin.com/in/david-shim/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/davidshxm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-amber-600 text-white rounded-lg hover:from-indigo-700 hover:to-amber-700 font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                GitHub
              </a>
              <a
                href="/DavidShim-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 text-gray-900 dark:text-white border-2 border-purple-200 dark:border-slate-700 rounded-lg font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
