import { useScrollAnimations } from '../hooks/useScrollAnimations';

const timeline = [
  {
    period: '2023 - Present',
    role: 'Assistant Manager - Mechanical Design & New Product Development',
    scope: [
      'Lead end-to-end development of large mechanical assemblies and system modules.',
      'Coordinate cross-functional work across design, production, purchase, quality, and installation support.',
      'Manage BOM structure, SAP master data, ECN tracking, and release workflows.',
      'Drive weight reduction, cost reduction, and manufacturability improvements across assemblies.',
    ],
    highlight: 'Team leadership, CAD governance, ECN systems, system-level optimization',
  },
  {
    period: '2022 - 2023',
    role: 'Design Engineer - Product Design',
    scope: [
      'Supported structural and mechanical detailing for industrial equipment and lifting-related assemblies.',
      'Prepared GD&T drawings and manufacturing-friendly outputs for fabrication and assembly teams.',
      'Converted design intent into clearer production documents and reusable CAD models.',
    ],
    highlight: 'Detailing, GD&T, industrial assemblies, production support',
  },
  {
    period: '2021 - 2022',
    role: 'Design Engineer - Process Equipment',
    scope: [
      'Worked on automated spray treatment systems, paint booths, ovens, and utility-related equipment.',
      'Handled mechanical calculations for pumps, blowers, piping, and HVAC-related support work.',
      'Used automation to reduce repetitive design effort and speed up deliverables.',
    ],
    highlight: 'Process equipment, utilities, CAD automation, faster delivery',
  },
  {
    period: '2019 - 2021',
    role: 'Jr. Design Engineer - Mechanical Systems',
    scope: [
      'Built sheet metal parts, weldments, and mechanical components with drawing and BOM support.',
      'Assisted with testing, validation, and engineering changes during development cycles.',
      'Supported ERP and PDM-related updates for release control and part management.',
    ],
    highlight: 'Sheet metal, weldments, BOM release, validation support',
  },
];

const software = [
  { name: 'SolidWorks', level: 'Expert', note: 'Primary CAD platform' },
  { name: 'CATIA V5', level: 'Advanced', note: 'Complex mechanical design' },
  { name: 'AutoCAD', level: 'Advanced', note: '2D drafting and layouts' },
  { name: 'Creo', level: 'Intermediate', note: 'Additional CAD support' },
  { name: 'Inventor', level: 'Intermediate', note: 'Modeling and detailing' },
  { name: 'SAP S/4HANA', level: 'Advanced', note: 'BOM and data management' },
  { name: 'Windchill / Vault / E-PDM', level: 'Intermediate', note: 'PLM and document control' },
  { name: 'DriveWorks Solo', level: 'Advanced', note: 'CAD automation workflows' },
];

const domains = [
  'Large Mechanical Assemblies',
  'Heavy Fabrication and Weldments',
  'Sheet Metal Assemblies',
  'Process Equipment and Utilities',
  'New Product Development',
  'Mechanical Drawing Packages',
  'Industrial Design Support',
  'Starter-Friendly Freelance Work',
];

export default function Experience() {
  useScrollAnimations();

  return (
    <main>
      <section className="relative flex flex-col items-center justify-center px-6 text-center" style={{ height: '60vh', backgroundColor: '#000000' }}>
        <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
          EXPERIENCE
        </div>
        <h1 className="text-display text-white" style={{ fontSize: '8vw' }}>
          7+ Years
        </h1>
        <h1 className="text-display text-white" style={{ fontSize: '8vw' }}>
          In Design and Development
        </h1>
        <p className="text-body mt-6 max-w-2xl" style={{ color: 'rgba(255,255,255,0.68)' }}>
          A practical timeline focused on mechanical design delivery, system improvement, and private industrial work.
        </p>
      </section>

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto max-w-[75rem]">
          <h2 className="reveal-element text-h2 mb-16 text-white">
            Career Timeline
          </h2>

          <div className="flex flex-col gap-6">
            {timeline.map((item) => (
              <article
                key={item.period}
                className="reveal-element flex flex-col gap-8 p-8 md:flex-row md:gap-12 md:p-10"
                style={{
                  backgroundColor: '#000000',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="md:w-1/4">
                  <div className="text-mono mb-2" style={{ color: '#888888' }}>
                    {item.period}
                  </div>
                  <div className="text-label uppercase" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    In-House / Development
                  </div>
                </div>

                <div className="md:w-3/4">
                  <h3 className="text-h3 mb-4 text-white" style={{ fontSize: '1.7rem' }}>
                    {item.role}
                  </h3>
                  {item.scope.map((line) => (
                    <p key={line} className="text-body mb-3" style={{ color: 'rgba(255,255,255,0.72)' }}>
                      {line}
                    </p>
                  ))}
                  <div className="mt-4 text-label uppercase" style={{ color: '#888888' }}>
                    {item.highlight}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#000000' }}>
        <div className="mx-auto grid max-w-[75rem] gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="reveal-element text-h2 mb-12 text-white">
              Tools and platforms I use.
            </h2>
            <div className="emerge-container flex flex-col gap-4">
              {software.map((tool) => (
                <div
                  key={tool.name}
                  className="emerge-item flex items-center justify-between gap-6 p-5"
                  style={{
                    backgroundColor: '#10182b',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div>
                    <h3 className="text-h3" style={{ fontSize: '1.15rem', color: '#ffffff' }}>
                      {tool.name}
                    </h3>
                    <p className="text-mono" style={{ color: '#888888' }}>
                      {tool.note}
                    </p>
                  </div>
                  <span
                    className="text-label uppercase rounded px-3 py-1"
                    style={{
                      backgroundColor: tool.level === 'Expert' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.8)',
                    }}
                  >
                    {tool.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="reveal-element text-h2 mb-12 text-white">
              Domains I can support.
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {domains.map((domain) => (
                <div
                  key={domain}
                  className="p-5"
                  style={{
                    backgroundColor: '#10182b',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <p className="text-body text-white">{domain}</p>
                </div>
              ))}
            </div>

            <h2 className="reveal-element text-h2 mb-8 mt-16 text-white">
              Quick profile
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '7+', label: 'Years in Industry' },
                { num: '4', label: 'Engineers Led' },
                { num: '50+', label: 'Deliverables Supported' },
                { num: '7', label: 'Certifications and Programs' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6"
                  style={{
                    backgroundColor: '#10182b',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-display mb-2 text-white" style={{ fontSize: '2rem' }}>
                    {stat.num}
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

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto max-w-[75rem]">
          <h2 className="reveal-element text-h2 mb-10 text-white">
            Certifications and development.
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              'CSWP - Certified SolidWorks Professional',
              'CSWPA - Sheet Metal',
              'CSWPA - Weldments',
              'DriveWorks Solo Certification',
              'Lean Six Sigma - Black Belt',
              'CATIA V5 R19',
              'PMP Certification - In Progress',
            ].map((cert) => (
              <div
                key={cert}
                className="p-5"
                style={{
                  backgroundColor: '#000000',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <p className="text-body text-white">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
