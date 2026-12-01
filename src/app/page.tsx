import Image from "next/image";

// 1. Import the components we created
import AboutMe from "@/components/aboutMe";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Project from "@/components/projects";
import Music from "@/components/Music";
import ContactPage from "@/components/contact";
import Equalizer from "@/components/Equalizer";

const STATS = [
  { value: "97.5%", label: "BodySync posture-detection accuracy" },
  { value: "95%", label: "EMG classification accuracy" },
  { value: "100+", label: "Engineering students mentored" },
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">

      <section id="home" className="relative flex flex-col items-center justify-center min-h-screen py-24 px-6 overflow-hidden scroll-mt-24">
        {/* Floating musical notes */}
        <div className="absolute top-20 left-10 text-sky-300/50 dark:text-sky-500/30 animate-music-note" style={{ animationDelay: '0s' }}>
          <span className="text-3xl" aria-hidden="true">♪</span>
        </div>
        <div className="absolute top-36 right-16 text-cyan-300/50 dark:text-cyan-500/30 animate-music-note" style={{ animationDelay: '0.6s' }}>
          <span className="text-4xl" aria-hidden="true">♫</span>
        </div>
        <div className="absolute bottom-28 left-24 text-sky-300/50 dark:text-sky-500/30 animate-music-note" style={{ animationDelay: '1.2s' }}>
          <span className="text-2xl" aria-hidden="true">♪</span>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center max-w-4xl mx-auto">
          {/* NOW PLAYING badge */}
          <div className="flex items-center gap-3 mb-8 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-full border border-sky-200 dark:border-slate-700 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-800 dark:text-slate-200 uppercase">
              Now Playing
            </span>
            <Equalizer />
          </div>

          <div className="mb-8 relative group">
            {/* Vinyl record: photo as the label, grooves spinning around it */}
            <div className="absolute inset-0 rounded-full bg-sky-500 opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="vinyl-groove animate-spin-slow w-56 h-56 md:w-64 md:h-64 relative rounded-full shadow-2xl ring-4 ring-sky-100 dark:ring-slate-700 flex items-center justify-center">
              <div className="w-32 h-32 md:w-36 md:h-36 relative overflow-hidden rounded-full border-4 border-white dark:border-slate-200 shadow-lg">
                <Image
                  src="/images/HeaderImage.JPG"
                  alt="Profile photo of David"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="absolute w-3 h-3 rounded-full bg-white dark:bg-slate-200 border border-gray-300" aria-hidden="true" />
            </div>
            {/* Musical note accent */}
            <div className="absolute -top-4 -right-4 text-sky-400 animate-float" aria-hidden="true">
              <span className="text-5xl">♪</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mb-8 -mt-2">
            Hover the record to pause the spin
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-gray-900 dark:text-white text-center">
            Hi, I&apos;m <span className="bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">David Shim</span>
          </h1>
          <p className="text-lg md:text-xl font-semibold text-sky-700 dark:text-sky-300 text-center mb-2">
            Biomedical Engineering @ University of Waterloo · Data Engineering &amp; SWE
          </p>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-slate-300 max-w-2xl text-center leading-relaxed mb-8">
            I compose{" "}
            <span className="font-semibold text-sky-600 dark:text-sky-400">code</span>{" "}
            and craft{" "}
            <span className="font-semibold text-cyan-600 dark:text-cyan-400">music</span>
            , blending technology and creativity into harmonious experiences.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              View the Discography
            </a>
            <a
              href="#music"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 text-gray-900 dark:text-white border-2 border-sky-200 dark:border-slate-700 rounded-full font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Hear the B-Side
            </a>
            <a
              href="/DavidShim-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 text-gray-900 dark:text-white border-2 border-sky-200 dark:border-slate-700 rounded-full font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Download Resume
            </a>
          </div>

          {/* Verified stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-sky-100 dark:border-slate-700 shadow-sm text-center"
              >
                <p className="text-3xl font-bold text-sky-500 dark:text-sky-400">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="mt-12 animate-bounce" aria-hidden="true">
            <svg className="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      <AboutMe />

      <Experience />

      <Project />

      <Skills />

      <Music />

      <ContactPage />

    </main>
  );
}
