import { useEffect, useRef } from 'react';
import { Link } from '../shims/react-router-dom';
import NeuralSphere from '../components/NeuralSphere';
import { useScrollAnimations } from '../hooks/useScrollAnimations';

const services = [
  {
    number: '01',
    title: '2D to 3D CAD Conversion',
    description:
      'Turn sketches, legacy drawings, and rough concepts into clean 3D CAD models, assemblies, and manufacturing-ready outputs.',
  },
  {
    number: '02',
    title: 'Sheet Metal and Weldments',
    description:
      'Create practical fabrication models with flat patterns, cut lists, weldment structures, and drawing packages that are easy to build.',
  },
  {
    number: '03',
    title: 'Mechanical Systems Design',
    description:
      'Support simple to advanced mechanical systems including utility assemblies, skids, frames, and process equipment layouts.',
  },
  {
    number: '04',
    title: 'Drawing Packs and BOM Cleanup',
    description:
      'Prepare tidy drawing releases, BOM structures, ECN-friendly updates, and data cleanup that help projects move faster.',
  },
  {
    number: '05',
    title: 'CAD Automation',
    description:
      'Reduce repetitive CAD work through macros, rule-based updates, drawing automation, and data workflows.',
  },
  {
    number: '06',
    title: 'Design Optimization',
    description:
      'Improve manufacturability, reduce unnecessary weight, simplify assemblies, and cut cost without over-engineering the design.',
  },
];

const certifications = [
  'CSWP - Certified SolidWorks Professional',
  'CSWPA - Sheet Metal',
  'CSWPA - Weldments',
  'DriveWorks Solo Certification',
  'Lean Six Sigma - Black Belt',
  'CATIA V5 R19',
  'PMP Certification - In Progress',
];

const featuredWork = [
  {
    title: 'Large Assembly Modules',
    category: 'Large Assembly Design',
    description:
      'Developed and improved large mechanical sub-assemblies, reducing structural weight by roughly 10% and lowering system cost through better cable and architecture decisions.',
    points: ['Heavy fabrication structures', 'Tower assemblies', 'BOM and ECN workflow support'],
  },
  {
    title: 'Sheet Metal and Weldment Package',
    category: 'Fabrication Deliverables',
    description:
      'Prepared practical manufacturing packs for fabricated parts, weldments, and support structures with cleaner drawings, clearer detailing, and faster release cycles.',
    points: ['Flat patterns', 'Weldment detailing', 'Release-ready drawing packs'],
  },
  {
    title: 'Process Equipment Support',
    category: 'Mechanical System Layouts',
    description:
      'Supported automated spray treatment, paint booth, oven, and utility-system detailing with mechanical calculations, layout discipline, and vendor-friendly outputs.',
    points: ['Pumps and blowers', 'Piping and HVAC support', 'Production-friendly layouts'],
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useScrollAnimations();

  useEffect(() => {
    const targets = [
      [subtitleRef.current, 180],
      [line1Ref.current, 340],
      [line2Ref.current, 500],
      [descRef.current, 680],
      [ctaRef.current, 820],
    ] as const;

    const timers: number[] = [];

    targets.forEach(([element, delay]) => {
      if (!element) return;
      element.style.transition = 'opacity 800ms ease, transform 800ms ease';
      timers.push(
        window.setTimeout(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }, delay)
      );
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <main>
      <section
        ref={heroRef}
        id="hero"
        className="relative w-full overflow-hidden"
        style={{ minHeight: '100vh', backgroundColor: '#000000' }}
      >
        <div className="hero-gradient" />
        <NeuralSphere />

        <div className="absolute inset-0 z-[2] flex items-center px-6 lg:px-10">
          <div className="mx-auto flex w-full max-w-[75rem] flex-col gap-10 pt-28 md:pt-20">
            <div className="max-w-2xl">
              <div
                ref={subtitleRef}
                className="text-label uppercase opacity-0"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                FREELANCE MECHANICAL DESIGN
              </div>

              <h1 className="text-white">
                <div
                  ref={line1Ref}
                  className="text-display opacity-0"
                  style={{ transform: 'translateY(48px)' }}
                >
                  Tirtharaj
                </div>
                <div
                  ref={line2Ref}
                  className="text-display opacity-0"
                  style={{ transform: 'translateY(48px)' }}
                >
                  Patil
                </div>
              </h1>

              <p
                ref={descRef}
                className="text-body mt-8 max-w-xl opacity-0"
                style={{ color: 'rgba(255,255,255,0.72)', transform: 'translateY(18px)' }}
              >
                2D to 3D CAD, sheet metal, weldments, mechanical system design, and documentation support for clients who need practical engineering work delivered quickly and cleanly.
              </p>

              <div
                ref={ctaRef}
                className="mt-10 flex flex-col gap-4 opacity-0 sm:flex-row"
                style={{ transform: 'translateY(18px)' }}
              >
                <Link
                  to="/projects"
                  className="inline-block rounded px-6 py-3 text-base font-normal text-white transition-colors duration-300"
                  style={{ backgroundColor: '#2a3244' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4a5163')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2a3244')}
                >
                  View Services
                </Link>
                <a
                  href="mailto:tirtharaj@nexusengg.in"
                  className="inline-block rounded border px-6 py-3 text-base font-normal text-white transition-colors duration-300"
                  style={{ borderColor: 'rgba(255,255,255,0.22)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)')}
                >
                  Start a Project
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { value: '7+', label: 'Years of Experience' },
                { value: '50+', label: 'Projects Supported' },
                { value: '4', label: 'Engineers Led' },
                { value: '100%', label: 'Confidential Work Ready' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 md:p-6"
                  style={{
                    backgroundColor: 'rgba(16, 24, 43, 0.92)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-display mb-2 text-white" style={{ fontSize: '2.1rem' }}>
                    {stat.value}
                  </div>
                  <div className="text-label" style={{ color: '#888888' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24 lg:px-10 md:py-36" style={{ backgroundColor: '#000000' }}>
        <div className="mx-auto flex max-w-[75rem] flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-[34%]">
            <div className="md:sticky md:top-28">
              <div className="reveal-element text-label uppercase" style={{ color: '#888888' }}>
                01 - ABOUT
              </div>
            </div>
          </div>

          <div className="md:w-[66%]">
            <h2 className="reveal-element text-h2 mb-6 text-white">
              Practical mechanical design for fast-moving freelance work.
            </h2>
            <p className="reveal-element text-body mb-10 max-w-2xl" style={{ color: 'rgba(255,255,255,0.72)' }}>
              I help clients turn ideas into usable mechanical models, drawings, and system layouts. My background covers product development, heavy fabrication, process equipment, BOM control, and CAD automation. The focus is simple: make the work easier to build, easier to release, and easier to approve.
            </p>

            <div className="reveal-element grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {services.slice(0, 3).map((service) => (
                <div
                  key={service.title}
                  className="p-6"
                  style={{
                    backgroundColor: '#10182b',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-mono mb-3" style={{ color: '#888888' }}>
                    {service.number}
                  </div>
                  <h3 className="text-h3 mb-3 text-white" style={{ fontSize: '1.6rem' }}>
                    {service.title}
                  </h3>
                  <p className="text-body" style={{ color: 'rgba(255,255,255,0.68)' }}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="px-6 py-24 lg:px-10 md:py-36" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto max-w-[75rem]">
          <div className="mb-16">
            <div className="reveal-element text-label uppercase mb-4" style={{ color: '#888888' }}>
              02 - SERVICES
            </div>
            <h2 className="reveal-element text-h2 text-white">
              Built for clients who need work done quickly and clearly.
            </h2>
          </div>

          <div className="emerge-container grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="emerge-item p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: '#000000',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="text-mono mb-4" style={{ color: '#888888' }}>
                  {service.number}
                </div>
                <h3 className="text-h3 mb-4 text-white" style={{ fontSize: '1.75rem' }}>
                  {service.title}
                </h3>
                <p className="text-body" style={{ color: 'rgba(255,255,255,0.68)' }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="px-6 py-24 lg:px-10 md:py-36" style={{ backgroundColor: '#000000' }}>
        <div className="mx-auto grid max-w-[75rem] gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="reveal-element text-label uppercase mb-4" style={{ color: '#888888' }}>
              03 - CERTIFICATIONS
            </div>
            <h2 className="reveal-element text-h2 mb-6 text-white">
              Credentials that support the freelance offering.
            </h2>
            <p className="reveal-element text-body max-w-xl" style={{ color: 'rgba(255,255,255,0.68)' }}>
              These certifications strengthen the work I deliver across CAD, manufacturing documentation, process improvement, and advanced mechanical design.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="p-5"
                style={{
                  backgroundColor: '#10182b',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <p className="text-body text-white">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-24 lg:px-10 md:py-36" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto max-w-[75rem]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="reveal-element text-label uppercase mb-4" style={{ color: '#888888' }}>
                04 - FEATURED WORK
              </div>
              <h2 className="reveal-element text-h2 text-white">
                Simple, useful project examples.
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-block rounded px-6 py-3 text-base font-normal text-white transition-colors duration-300"
              style={{ backgroundColor: '#2a3244' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4a5163')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2a3244')}
            >
              See Project Details
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4">
            {featuredWork.map((item) => (
              <div
                key={item.title}
                className="p-8 md:p-10"
                style={{
                  backgroundColor: '#000000',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="mb-4 flex flex-wrap items-center gap-4">
                  <span className="text-label uppercase" style={{ color: '#888888' }}>
                    {item.category}
                  </span>
                </div>
                <h3 className="text-h3 mb-4 text-white" style={{ fontSize: '1.75rem' }}>
                  {item.title}
                </h3>
                <p className="text-body mb-6 max-w-3xl" style={{ color: 'rgba(255,255,255,0.68)' }}>
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {item.points.map((point) => (
                    <span
                      key={point}
                      className="rounded px-3 py-2 text-label"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        color: 'rgba(255,255,255,0.82)',
                      }}
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 pb-0 pt-24 lg:px-10 md:pt-36" style={{ backgroundColor: '#000000' }}>
        <div className="mx-auto max-w-[75rem] text-center">
          <h2 className="reveal-element text-h2 mb-6 text-white" style={{ fontSize: '4.5rem' }}>
            Ready for your next CAD project?
          </h2>
          <p className="reveal-element mx-auto mb-10 max-w-2xl text-body" style={{ color: 'rgba(255,255,255,0.68)' }}>
            If you need a freelancer who can jump in quickly, handle industrial design work carefully, and deliver practical mechanical design output, let&apos;s talk.
          </p>

          <div className="reveal-element flex flex-col justify-center gap-4 pb-24 md:flex-row md:pb-36">
            <Link
              to="/contact"
              className="inline-block rounded px-6 py-3 text-base font-normal text-white transition-colors duration-300"
              style={{ backgroundColor: '#2a3244' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4a5163')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2a3244')}
            >
              Contact Me
            </Link>
            <a
              href="https://www.linkedin.com/in/nexus-engg-automation"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded border px-6 py-3 text-base font-normal text-white transition-colors duration-300"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
            >
              Nexus LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
