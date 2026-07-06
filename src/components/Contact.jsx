function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-[0_0_80px_rgba(124,58,237,0.15)] backdrop-blur-xl sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let’s build something unforgettable.</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
              Tell me about your product, your audience, and the experience you want to create. I’ll shape it into a polished digital experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
              <a href="https://github.com" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-cyan-400/40 hover:text-cyan-200">
                GitHub
              </a>
              <a href="https://linkedin.com" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-cyan-400/40 hover:text-cyan-200">
                LinkedIn
              </a>
            <a href="mailto:khandevlabs@gmail.com" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-cyan-400/40 hover:text-cyan-200">
                khandevlabs@gmail.com
              </a>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Name"
                className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
              />
              <input
                type="email"
                placeholder="Email"
                className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>
            <input
              type="text"
              placeholder="Project Type"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
            />
            <textarea
              rows="5"
              placeholder="Tell me about your vision..."
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
            />
            <button
              type="button"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-1"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Khan DevLab. Crafted for premium digital experiences.</p>
        <div className="flex gap-4">
          <a href="#home" className="transition hover:text-cyan-200">Top</a>
          <a href="#services" className="transition hover:text-cyan-200">Services</a>
          <a href="#projects" className="transition hover:text-cyan-200">Projects</a>
        </div>
      </footer>
    </section>
  )
}

export default Contact
