import img1 from '../images/we are creative.jpg'
import img2 from '../images/architect.jpg'
import img3 from '../images/web6.jpg'
import img4 from '../images/pexels-shkrabaanthony-4348088.jpg'
import img5 from '../images/bed 2.jpg'
import img6 from '../images/pexels-kampus-8636625.jpg'
import img7 from '../images/istockphoto-1323401361-612x612.jpg'
import img8 from '../images/pexels-gochrisgoxyz-1477166.jpg'
import img9 from '../images/pexels-fotios-photos-1182338.jpg'
import img10 from '../images/pexels-simonptr-33491037 (1).jpg'
import img11 from '../images/pexels-daejeung-14072296.jpg'
import img12 from '../images/download (1).jpg'
import img13 from '../images/5762.jpg'

const myProjects = [
 {
  id: 1,
  title: 'We Are Creative',
  subtitle: 'Premium Creative Agency',
  description: 'A cutting-edge agency landing experience featuring dark glassmorphism, glowing hover effects, and premium fluid scroll animations.',
  tags: ['HTML5', 'Bootstrap 5', 'CSS3'],
  liveLink: 'https://we-are-creative-iota.vercel.app/',
  githubLink: 'https://github.com/aqsakhannasir-cell/we-are-creative.git',
  image: img1,
},
  {
    id: 2,
    title: 'BR Architect',
    subtitle: 'Architecture Portfolio',
    description: 'An elegant architecture showcase with a minimal layout tailored for premium visual presentation.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite11/',
    githubLink: '',
    image: img2,
  },
  {
    id: 3,
    title: 'Web development',
    subtitle: 'Services Site',
    description: 'A polished services website focused on clarity, trust, and strong conversion-driven messaging.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite7/',
    githubLink: '',
    image: img3,
  },
  {
    id: 4,
    title: 'Calligraphy',
    subtitle: 'Art Portfolio',
    description: 'An artistic portfolio concept designed to highlight form, sophistication, and refined layout balance.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://baghipc786-ux.github.io/mywebsite0/',
    githubLink: '',
    image: img4,
  },
  {
    id: 5,
    title: 'Grand Hotel',
    subtitle: 'Hospitality Website',
    description: 'A luxury hospitality landing experience with elegant visuals and a welcoming user flow.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://baghipc786-ux.github.io/mywebsite8/',
    githubLink: '',
    image: img5,
  },
  {
    id: 6,
    title: 'Creatr',
    subtitle: 'Creative Studio',
    description: 'A vibrant studio website that blends creativity, personality, and modern web polish.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://baghipc786-ux.github.io/mywebsite02/',
    githubLink: '',
    image: img6,
  },
  {
    id: 7,
    title: 'Best BBQ',
    subtitle: 'Restaurant Landing Page',
    description: 'A mouthwatering restaurant landing page built for appetite, atmosphere, and strong visual impact.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite1/',
    githubLink: '',
    image: img7,
  },
  {
    id: 8,
    title: 'Flower Shop',
    subtitle: 'E-Commerce Concept',
    description: 'A charming storefront concept designed to feel warm, fresh, and inviting to browse.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite2/',
    githubLink: '',
    image: img8,
  },
  {
    id: 9,
    title: 'Blomster Budet',
    subtitle: 'Floral Delivery',
    description: 'A floral delivery landing experience with a soft aesthetic and polished conversion-focused layout.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite4/',
    githubLink: '',
    image: img9,
  },
  {
    id: 10,
    title: 'Work Out',
    subtitle: 'Fitness Landing Page',
    description: 'A energetic fitness landing page built to inspire action and drive engagement quickly.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite8/',
    githubLink: '',
    image: img10,
  },
  {
    id: 11,
    title: 'ADP Website',
    subtitle: 'Corporate Portal',
    description: 'A professional corporate portal concept with a structured, credible, and modern presentation.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite9/',
    githubLink: '',
    image: img11,
  },
  {
    id: 12,
    title: 'Green Leaf',
    subtitle: 'Eco Friendly Theme',
    description: 'A sustainability-focused theme with a calm palette and thoughtful design rhythm.',
    tags: ['HTML', 'Bootstrap'],
    liveLink: 'https://786baghi-droid.github.io/mywebsite12/',
    githubLink: '',
    image: img12,
  },
   {
    id: 13,
    title: 'Task Management App',
    subtitle: 'Full-Stack Productivity Tool',
    description: 'A complete 0 to 100 task management application featuring dynamic task tracking, robust data handling, and an active project workflow.',
    tags: ['React', 'Node.js', 'MySQL', 'Tailwind CSS'],
    liveLink: 'https://task-7e5nrv7i2-nkatelierofficial-debugs-projects.vercel.app', 
    githubLink: 'https://github.com/nkatelierofficial-debug/task-app',
    image: img13, 
  },
]

function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            A polished portfolio of high-tier, product-led builds—each representing a high-top iteration engineered for peak performance. This high-top development approach is designed to look premium from the first click, driving conversions with seamless elegance and precision-crafted user journeys.
          </h2>
        </div>
        <a href="#contact" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
          Start your build ↗
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', padding: '20px', backgroundColor: '#0b1329' }}>
        {myProjects.map((project) => (
          <article
            key={project.id}
            style={{ backgroundColor: '#1c2541', borderRadius: '16px', padding: '20px', border: '1px solid #3a506b', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div style={{ marginBottom: '16px', overflow: 'hidden', borderRadius: '12px' }}>
              <img src={project.image} alt={project.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '16px' }} />
            </div>

            <div className="flex flex-1 flex-col">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1 text-xs text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4">
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-cyan-400">{project.subtitle}</p>
                <h3 className="text-xl font-bold tracking-wide text-white">{project.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      backgroundColor: '#06b6d4',
                      color: '#000',
                      fontWeight: 'bold',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontSize: '14px',
                    }}
                  >
                    Live Demo
                  </a>
                ) : (
                  <span
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      backgroundColor: '#1e293b',
                      color: '#64748b',
                      fontWeight: 'bold',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      border: '1px solid #475569',
                      fontSize: '14px',
                    }}
                  >
                    Live Demo
                  </span>
                )}

                {project.githubLink ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      backgroundColor: '#1e293b',
                      color: '#fff',
                      fontWeight: '500',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      border: '1px solid #475569',
                      textDecoration: 'none',
                      fontSize: '14px',
                    }}
                  >
                    GitHub
                  </a>
                ) : (
                  <span
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      backgroundColor: '#1e293b',
                      color: '#64748b',
                      fontWeight: '500',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      border: '1px solid #475569',
                      fontSize: '14px',
                    }}
                  >
                    GitHub
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
