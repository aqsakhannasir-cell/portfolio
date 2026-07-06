const services = [
  {
    title: 'Full Stack Development',
    description: 'End-to-end web apps crafted with React, Node.js, Express, and MySQL for smooth performance and maintainable architecture.',
    features: ['Scalable architecture', 'Modern UI', 'API integrations'],
  },
  {
    title: 'High-Converting Landing Pages',
    description: 'Conversion-focused interfaces tailored for product launches, agencies, and service brands that need clarity and speed.',
    features: ['Hero-first storytelling', 'Mobile-first UX', 'SEO-ready structure'],
  },
  {
    title: 'Custom Database Design',
    description: 'Clean, secure database planning and implementation for real-time dashboards, CRM-style tools, and business workflows.',
    features: ['Relational design', 'Optimized queries', 'Reliable data flow'],
  },
]

function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Services</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Building digital products that look sharp and perform even sharper.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="group rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_50px_rgba(0,245,160,0.16)]"
          >
            <div className="mb-4 h-11 w-11 rounded-2xl border border-cyan-400/25 bg-cyan-400/10" />
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-400">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
