function HeroSection() {
  return (
    <section id="home" className="grid gap-10 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
      <div>
        <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 backdrop-blur-md">
          Full Stack Web Developer • MERN Stack • MySQL
        </div>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
          Engineering Modern Digital Experiences.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
          I build premium web products with thoughtful UX, scalable architecture, and conversion-driven design for founders, startups, and ambitious brands.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-center font-semibold text-slate-950 transition hover:-translate-y-1"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-center font-semibold text-slate-100 backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-400/40"
          >
            Book a Discovery Call
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
          {['React.js', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'].map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_80px_rgba(124,58,237,0.15)] backdrop-blur-xl">
        <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Premium product development</h2>
            </div>
            <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
              Available now
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-400">Delivery</p>
              <p className="mt-2 text-3xl font-semibold text-white">800+</p>
              <p className="mt-1 text-sm text-slate-400">Projects launched</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-400">Specialty</p>
              <p className="mt-2 text-3xl font-semibold text-white">100%</p>
              <p className="mt-1 text-sm text-slate-400">Responsive UI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
