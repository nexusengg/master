import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactElement,
  type MouseEventHandler,
  type ReactNode,
} from 'react';

type LocationLike = {
  pathname: string;
  search: string;
  hash: string;
};

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  replace?: boolean;
};

type RouteProps = {
  path: string;
  element: ReactNode;
};

const LocationContext = createContext<LocationLike>({
  pathname: '/',
  search: '',
  hash: '',
});

function readLocation(): LocationLike {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }

  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

function go(to: string, replace = false) {
  if (typeof window === 'undefined') return;

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function HashRouter({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<LocationLike>(() => readLocation());

  useEffect(() => {
    const update = () => setLocation(readLocation());
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return <LocationContext.Provider value={location}>{children}</LocationContext.Provider>;
}

export function useLocation() {
  return useContext(LocationContext);
}

export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const href = to;

  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) {
      return;
    }

    event.preventDefault();
    go(href, replace);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function Routes({ children }: { children: ReactNode }) {
  const location = useLocation();

  const element = useMemo(() => {
    const routes = Children.toArray(children).filter(isValidElement) as ReactElement<RouteProps>[];

    const match = routes.find((route) => {
      const path = route.props.path;
      return path === location.pathname;
    });

    return match ? match.props.element : null;
  }, [children, location.pathname]);

  return <>{element}</>;
}

export function Route(_: RouteProps) {
  return null;
}
