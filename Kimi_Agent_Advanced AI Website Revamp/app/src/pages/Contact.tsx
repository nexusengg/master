import { useState } from 'react';
import { useScrollAnimations } from '../hooks/useScrollAnimations';

export default function Contact() {
  useScrollAnimations();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '2D to 3D CAD',
    budget: 'Starter / Small Project',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:tirtharaj@nexusengg.in?subject=${encodeURIComponent(
      `Project inquiry from ${formData.name || 'website visitor'}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nBudget Range: ${formData.budget}\nLinkedIn: https://www.linkedin.com/in/nexus-engg-automation\n\nMessage:\n${formData.message}`
    )}`;
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '0.25rem',
    padding: '0.875rem 1rem',
    color: '#ffffff',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 300,
    fontSize: '1.05rem',
    lineHeight: '170%',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  };

  return (
    <main>
      <section className="relative flex flex-col items-center justify-center px-6 text-center" style={{ height: '50vh', backgroundColor: '#000000' }}>
        <div className="text-label mb-4 uppercase" style={{ color: '#888888' }}>
          CONTACT
        </div>
        <h1 className="text-display text-white" style={{ fontSize: '8vw' }}>
          Let&apos;s Talk
        </h1>
        <p className="text-body mt-6 max-w-2xl" style={{ color: 'rgba(255,255,255,0.68)' }}>
          Share the project scope, deadline, and what you want built. I usually reply within one business day.
        </p>
      </section>

      <section className="px-6 py-24 md:py-36 lg:px-10" style={{ backgroundColor: '#10182b' }}>
        <div className="mx-auto flex max-w-[75rem] flex-col gap-16 md:flex-row">
          <div className="md:w-1/2">
            <h2 className="reveal-element text-h2 mb-6 text-white">
              Ready for starter-friendly freelance work.
            </h2>
            <p className="reveal-element text-body mb-10" style={{ color: 'rgba(255,255,255,0.68)' }}>
              I focus on practical mechanical design tasks that can start quickly: 2D to 3D conversions, sheet metal detailing, weldments, assemblies, and clear manufacturing output.
            </p>

            <div className="reveal-element space-y-6">
              <div>
                <div className="text-label uppercase mb-2" style={{ color: '#888888' }}>
                  Email
                </div>
                <a className="text-h3 text-white" style={{ fontSize: '1.4rem' }} href="mailto:tirtharaj@nexusengg.in">
                  tirtharaj@nexusengg.in
                </a>
              </div>
              <div>
                <div className="text-label uppercase mb-2" style={{ color: '#888888' }}>
                  LinkedIn
                </div>
                <a
                  className="text-body text-white"
                  href="https://www.linkedin.com/in/nexus-engg-automation"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/nexus-engg-automation
                </a>
              </div>
              <div>
                <div className="text-label uppercase mb-2" style={{ color: '#888888' }}>
                  Work Style
                </div>
                <p className="text-body" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Confidential, responsive, and focused on clean deliverables that are easy to approve and manufacture.
                </p>
              </div>
            </div>

            <div className="reveal-element mt-10 border-t pt-8" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <p className="text-label uppercase mb-4" style={{ color: '#888888' }}>
                Best fit projects
              </p>
              <p className="text-body" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Small to advanced CAD jobs, industrial design support, mechanical system detailing, drawing release cleanup, and fast-turnaround support work.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="md:w-1/2 flex flex-col gap-6">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
              required
            />
            <input
              type="text"
              placeholder="Project type"
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
            />
            <select
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              style={{
                ...inputStyle,
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                paddingRight: '2.5rem',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
            >
              <option value="Starter / Small Project">Starter / Small Project</option>
              <option value="Medium Design Package">Medium Design Package</option>
              <option value="Advanced Mechanical System">Advanced Mechanical System</option>
              <option value="Confidential Ongoing Support">Confidential Ongoing Support</option>
            </select>
            <textarea
              placeholder="Tell me what you need built..."
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{
                ...inputStyle,
                resize: 'vertical',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
              required
            />
            <button
              type="submit"
              className="w-full rounded py-3.5 font-normal text-base transition-colors duration-300"
              style={{ backgroundColor: '#ffffff', color: '#000000' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e0e0e0')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ffffff')}
            >
              Open Email Client
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
