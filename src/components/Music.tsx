import Equalizer from "@/components/Equalizer";
import NowPlaying from "@/components/NowPlaying";

export default function Music() {
  return (
    <section id="music" className="py-20 md:py-28 px-6 bg-white dark:bg-slate-950 relative overflow-hidden scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="text-sm font-bold tracking-[0.25em] uppercase text-purple-600 dark:text-purple-400 mb-3">
            The B-Side
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Off the{" "}
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
              Clock
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 mx-auto rounded-full mt-4"></div>
          <p className="text-gray-600 dark:text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
            Code is the A-side. This is the flip side.
          </p>
        </div>

        {/* Live Spotify card: full-width strip above the two existing cards. */}
        <div className="mb-6">
          <NowPlaying />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="p-8 bg-gradient-to-br from-purple-600 via-indigo-600 to-amber-600 text-white rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl" aria-hidden="true">🎸</span>
                <Equalizer />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Guitar covers, live on Instagram</h3>
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                I play bass guitar, cello, play guitar covers, and sing.
                Music is how I stay creative outside of code! I enjoy singing and play covers as it
                is a lot like debugging a pipeline: listen closely, isolate the
                part that isn&apos;t working, and play it again until it clicks.
              </p>
              <p className="text-purple-100 leading-relaxed">
                My covers live on Instagram — come for a cover, stay for the
                occasional bass.
              </p>
            </div>
            <a
              href="https://www.instagram.com/guitar_shxms/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              Follow @guitar_shxms on Instagram
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          <div className="p-8 bg-purple-50/60 dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What I play</h3>
              <ul className="space-y-4 text-gray-700 dark:text-slate-300 text-lg leading-relaxed">
                <li className="flex gap-3">
                  <span aria-hidden="true">🎸</span>
                  <span><strong className="text-gray-900 dark:text-white">Classical guitar</strong> — arranging covers and playing for fun.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true">🎸</span>
                  <span><strong className="text-gray-900 dark:text-white">Bass Guitar</strong> — do love a good slap song.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true">🎻</span>
                  <span><strong className="text-gray-900 dark:text-white">Cello</strong> — appreciating the classics.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true">🎤</span>
                  <span><strong className="text-gray-900 dark:text-white">Singing</strong> — because a melody deserves a voice.</span>
                </li>
              </ul>
            </div>
            <p className="mt-8 text-gray-600 dark:text-slate-400">
              Got a song you&apos;d like to hear covered?{" "}
              <a href="#contact" className="font-semibold text-purple-600 dark:text-purple-400 hover:underline">
                Request a song
              </a>{" "}
              — send it through the contact form below.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
