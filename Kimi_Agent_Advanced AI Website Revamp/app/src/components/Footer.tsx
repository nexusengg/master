import { Link } from '../shims/react-router-dom';

export default function Footer() {
  return (
    <footer className="slow-fade" style={{ backgroundColor: '#000000', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="mx-auto max-w-[75rem] px-6 pb-8 pt-16 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="mb-2 text-base font-medium uppercase tracking-[0.1em] text-white font-space">
              Tirtharaj Patil
            </div>
            <div className="text-label uppercase" style={{ color: '#888888' }}>
              Mechanical Design Freelancer
            </div>
            <p className="text-body mt-4" style={{ color: 'rgba(255,255,255,0.68)' }}>
              Freelance support for 2D to 3D CAD, sheet metal, weldments, mechanical systems, and practical design release work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
                Navigate
              </div>
              <ul className="space-y-2">
                {[
                  ['Home', '/'],
                  ['Projects', '/projects'],
                  ['Experience', '/experience'],
                  ['Contact', '/contact'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <Link className="text-label transition-colors duration-300 hover:text-white" style={{ color: '#888888' }} to={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
                Services
              </div>
              <ul className="space-y-2">
                {['2D to 3D CAD', 'Sheet Metal', 'Weldments', 'Mechanical Systems'].map((item) => (
                  <li key={item}>
                    <span className="text-label" style={{ color: '#888888' }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
              Contact
            </div>
            <div className="space-y-2">
              <p className="text-body" style={{ color: 'rgba(255,255,255,0.72)' }}>
                tirtharaj@nexusengg.in
              </p>
              <a
                className="text-body block"
                style={{ color: 'rgba(255,255,255,0.72)' }}
                href="https://www.linkedin.com/in/nexus-engg-automation"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/nexus-engg-automation
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="text-mono" style={{ color: 'rgba(136,136,136,0.6)' }}>
            2026 Tirtharaj Patil. Mechanical design and CAD support.
          </p>
        </div>
      </div>
    </footer>
  );
}
