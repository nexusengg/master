import { useScrollAnimations } from '../hooks/useScrollAnimations';

const projectGroups = [
  {
    title: '2D to 3D CAD Conversion',
    summary:
      'A fast entry point for clients who already have hand sketches, PDF drawings, or old CAD data and need a usable 3D model.',
    details: [
      'Rebuild legacy drawings into clean, editable 3D models',
      'Create part and assembly structures with a usable BOM',
      'Prepare drawings that are easier to quote, manufacture, and revise',
    ],
    deliverables: ['3D CAD model', '2D drawing cleanup', 'Assembly views'],
  },
  {
    title: 'Large Assembly Modules',
    summary:
      'Large-assembly work covering structural details, sheet metal components, and release-ready manufacturing packs.',
    details: [
      'Large welded and fabricated assemblies',
      'Structural optimization for weight and cost reduction',
      'BOM updates, ECN tracking, and release coordination',
    ],
    deliverables: ['Heavy fabrication', 'BOM structure', 'ECN support'],
  },
  {
    title: 'Sheet Metal and Weldment Packages',
    summary:
      'Detailed fabrication deliverables for brackets, frames, supports, and subsystem components that need to move quickly to the shop floor.',
    details: [
      'Flat patterns, bend details, and cut-ready outputs',
      'Weldment drawings with clear part identification',
      'Manufacturing-friendly layouts and revision control',
    ],
    deliverables: ['Flat patterns', 'Weldment drawings', 'Release pack'],
  },
  {
    title: 'Process Equipment and Utility Systems',
    summary:
      'Mechanical layout support for spray systems, paint booths, ovens, piping, blowers, and support frames.',
    details: [
      'System layout and equipment arrangement',
      'Mechanical calculations for pumps, fans, and utilities',
      'Detailing for practical installation and service access',
    ],
    deliverables: ['Layout support', 'Equipment detailing', 'Utilities'],
  },
  {
    title: 'CAD Automation and Data Cleanup',
    summary:
      'Useful support for teams that want to reduce repetitive CAD tasks and clean up drawing or BOM data without redoing everything manually.',
    details: [
      'Macro-assisted updates and rule-driven workflows',
      'Drawing title block and BOM cleanup',
      'SAP-friendly master data preparation',
    ],
    deliverables: ['Macro support', 'BOM cleanup', 'Data handling'],
  },
];

export default function Projects() {
  useScrollAnimations();

  return (
    <main>
      <section className="relative flex flex-col items-center justify-center px-6 text-center" style={{ height: '60vh', backgroundColor: '#000000' }}>
        <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
          PROJECTS
        </div>
        <h1 className="text-display text-white" style={{ fontSize: '8vw' }}>
          Freelance
        </h1>
        <h1 className="text-display text-white" style={{ fontSize: '8vw' }}>
          Project Work
        </h1>
        <p className="text-body mt-6 max-w-2xl" style={{ color: 'rgba(255,255,255,0.68)' }}>
          A simple set of project examples that show the kind of mechanical design work I can take on right away.
        </p>
      </section>

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto max-w-[75rem]">
          <div className="flex flex-col gap-4">
            {projectGroups.map((project) => (
              <article
                key={project.title}
                className="reveal-element p-8 md:p-10"
                style={{
                  backgroundColor: '#000000',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="text-label uppercase" style={{ color: '#888888' }}>
                    FREELANCE CAPABILITY
                  </span>
                </div>
                <h2 className="text-h2 mb-4 text-white" style={{ fontSize: '1.9rem' }}>
                  {project.title}
                </h2>
                <p className="text-body mb-6 max-w-4xl" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {project.summary}
                </p>

                <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <ul className="space-y-3">
                    {project.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-body" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        <span className="mt-2 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-white/30" />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="rounded p-5" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="text-label uppercase mb-4" style={{ color: '#888888' }}>
                      Typical Deliverables
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {project.deliverables.map((deliverable) => (
                        <span
                          key={deliverable}
                          className="rounded px-3 py-2 text-label"
                          style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.82)' }}
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#000000' }}>
        <div className="mx-auto max-w-[75rem] text-center">
          <h2 className="reveal-element text-h2 mb-6 text-white">
            Need help on a starter project?
          </h2>
          <p className="reveal-element mx-auto mb-10 max-w-2xl text-body" style={{ color: 'rgba(255,255,255,0.68)' }}>
            I am happy to take on small, clear, and industrial design jobs that can build quickly into bigger mechanical design work.
          </p>
          <a
            href="mailto:tirtharaj@nexusengg.in"
            className="inline-block rounded px-6 py-3 text-base font-normal text-white transition-colors duration-300"
            style={{ backgroundColor: '#2a3244' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4a5163')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2a3244')}
          >
            tirtharaj@nexusengg.in
          </a>
        </div>
      </section>
    </main>
  );
}
