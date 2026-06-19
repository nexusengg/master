import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from '../shims/react-router-dom';

export default function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [displayLocation, setDisplayLocation] = useState(location);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setVisible(false);
      const timeout = window.setTimeout(() => {
        setDisplayLocation(location);
        setDisplayChildren(children);
        window.scrollTo(0, 0);
        requestAnimationFrame(() => setVisible(true));
      }, 220);

      return () => window.clearTimeout(timeout);
    } else {
      setDisplayChildren(children);
      setVisible(true);
    }
  }, [location, children, displayLocation.pathname]);

  return (
    <div
      key={displayLocation.pathname}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 280ms ease, transform 280ms ease',
      }}
    >
      {displayChildren}
    </div>
  );
}
