const categories = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'MySQL'],
  },
  {
    title: 'Tools',
    items: ['GitHub', 'Vercel', 'Figma', 'Postman'],
  },
]

function TechStack() {
  return (
    <section id="tech-stack" className="py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Tech Stack</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A modern toolchain for elegant, high-performance websites.</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
            <h3 className="text-xl font-semibold text-white">{category.title}</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {category.items.map((item) => (
                <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200 shadow-[0_0_25px_rgba(0,245,160,0.1)]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TechStack
