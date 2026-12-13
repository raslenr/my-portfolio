import { useEffect, useState } from 'react';
import { ArrowUpRight, X, Play, CheckCircle2, Code2 } from 'lucide-react';

const projects = [
  {
    id: '1click',
    number: '01',
    title: '1click',
    subtitle: 'AI-powered marketing platform',
    category: 'AI SaaS Platform',
    status: 'In development',
    description:
      'An AI-powered marketing platform designed to give small and medium-sized businesses access to a complete marketing team from one workspace.',
    contribution:
      'Product concept and platform development, bringing the marketing workflow, specialist agents, and business tools together into one product.',
    features: [
      'Eight specialist AI roles covering marketing strategy, research, branding, social media, creative direction, SEO, performance marketing, and growth analysis.',
      'A unified workspace for missions, brand identity, content creation, and marketing planning.',
      'Marketing calendar, advertising workspace, analytics, and reports.',
      'Designed with Tunisian small and medium-sized businesses in mind.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Express', 'Supabase'],
    video: '/projects/1click/video.mp4',
    poster: '/projects/1click/poster.jpg',
    accent: 'from-violet-500 via-blue-500 to-cyan-400',
  },
  {
    id: 'choufli-hal',
    number: '02',
    title: 'Choufli Hal',
    subtitle: 'Tunisian services marketplace',
    category: 'Digital Marketplace',
    status: 'In development',
    description:
      'A digital services marketplace designed to connect people who need a service with technicians who can provide it, making it easier to discover and request local services.',
    contribution:
      'Marketplace concept and platform development, with attention to the customer experience, technician workflows, and Arabic-language interface.',
    features: [
      'A marketplace connecting customers with local technicians.',
      'Service discovery and customer-facing booking workflows.',
      'Arabic interface and right-to-left layout support.',
      'A marketplace structure designed around local service needs in Tunisia.',
    ],
    technologies: ['React', 'Vite', 'Supabase', 'Arabic RTL'],
    video: '/projects/choufli-hal/video.mp4',
    poster: '/projects/choufli-hal/poster.jpg',
    accent: 'from-amber-400 via-orange-500 to-red-500',
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 md:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-800 mb-5">
            Selected work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">
            Featured <span className="text-yellow-400">Projects</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Products built around real problems, combining technology,
            thoughtful design, and practical solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View ${project.title} project details`}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl hover:border-yellow-400 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400"
            >
              <div className="relative aspect-video overflow-hidden bg-gray-950">
                <img
                  src={project.poster}
                  alt={`${project.title} project preview`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-7 h-7 ml-1 fill-current" />
                  </span>
                </div>

                <div className="absolute top-5 left-5">
                  <span className="rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-3 py-2">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-5 right-5">
                  <span className="text-white text-xs font-semibold bg-black/60 backdrop-blur-sm rounded-full px-3 py-2">
                    Watch presentation
                  </span>
                </div>
              </div>

              <div className="p-7 md:p-8">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-sm font-bold tracking-widest text-yellow-600">
                    PROJECT {project.number}
                  </span>
                  <span className="text-xs font-medium text-gray-500 border border-gray-200 rounded-full px-3 py-1.5">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-black mb-2 group-hover:text-yellow-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-500 font-medium mb-4">
                  {project.subtitle}
                </p>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-sm font-semibold text-black">
                    Explore project
                  </span>
                  <span className="w-10 h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm overflow-y-auto p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="relative w-full max-w-5xl mx-auto my-4 sm:my-8 bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className={`h-1.5 bg-gradient-to-r ${selectedProject.accent}`} />

            <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-5 border-b border-gray-100">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-yellow-600 mb-1">
                  Project {selectedProject.number}
                </p>
                <h3
                  id="project-dialog-title"
                  className="text-xl sm:text-2xl font-bold text-black"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project presentation"
                className="shrink-0 w-10 h-10 rounded-full bg-gray-100 hover:bg-yellow-400 text-black flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black">
              <video
                key={selectedProject.id}
                className="w-full max-h-[65vh] aspect-video object-contain"
                controls
                playsInline
                preload="metadata"
                poster={selectedProject.poster}
              >
                <source src={selectedProject.video} type="video/mp4" />
                Your browser does not support HTML video.
              </video>
            </div>

            <div className="p-6 sm:p-9 md:p-10">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full px-3 py-2">
                  {selectedProject.category}
                </span>
                <span className="bg-gray-100 text-gray-600 text-xs font-semibold rounded-full px-3 py-2">
                  {selectedProject.status}
                </span>
              </div>

              <h4 className="text-2xl sm:text-3xl font-bold text-black mb-4">
                {selectedProject.subtitle}
              </h4>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-9">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-9">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-9 h-9 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </span>
                    <h5 className="text-lg font-bold text-black">
                      My contribution
                    </h5>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-9 h-9 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <h5 className="text-lg font-bold text-black">
                      Key features
                    </h5>
                  </div>

                  <ul className="space-y-3">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-gray-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-yellow-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-7">
                <h5 className="text-sm uppercase tracking-widest font-bold text-gray-500 mb-4">
                  Technologies & tools
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-yellow-400 hover:text-black transition-colors"
                >
                  Close presentation
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
