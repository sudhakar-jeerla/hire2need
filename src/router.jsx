/**
 * Tiny History-API router (no dependency). API mirrors react-router-dom:
 *   <Router> <Routes routes={[{ path, element }]} /> <Link to="" /> useNavigate() useParams()
 *   useLocation() useSearchParams()
 * To switch to react-router-dom later, replace imports of "./router" with "react-router-dom".
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const RouterCtx = createContext(null);
const ParamsCtx = createContext({});

const read = () => ({
  pathname: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
});

export function Router({ children }) {
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (typeof to === "number") {
      window.history.go(to);
      return;
    }
    const url = new URL(to, window.location.href);
    const next = url.pathname + url.search + url.hash;
    const cur = window.location.pathname + window.location.search + window.location.hash;
    if (next !== cur) {
      window.history[replace ? "replaceState" : "pushState"]({}, "", next);
    }
    setLoc(read());
  }, []);

  const value = useMemo(() => ({ loc, navigate }), [loc, navigate]);
  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>;
}

export const useLocation = () => useContext(RouterCtx).loc;
export const useNavigate = () => useContext(RouterCtx).navigate;
export const useParams = () => useContext(ParamsCtx);

export function useSearchParams() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const setParams = useCallback(
    (next, opts = { replace: true }) => {
      const p = new URLSearchParams(next);
      const qs = p.toString();
      navigate(window.location.pathname + (qs ? `?${qs}` : ""), opts);
    },
    [navigate]
  );
  return [params, setParams];
}

export function matchPath(pattern, pathname) {
  const clean = (s) => s.replace(/\/+$/, "") || "/";
  const pp = clean(pattern).split("/");
  const sp = clean(pathname).split("/");
  if (pattern === "*") return {};
  if (pp.length !== sp.length) return null;
  const params = {};
  for (let i = 0; i < pp.length; i++) {
    if (pp[i].startsWith(":")) params[pp[i].slice(1)] = decodeURIComponent(sp[i]);
    else if (pp[i] !== sp[i]) return null;
  }
  return params;
}

export function Routes({ routes }) {
  const { pathname } = useLocation();
  for (const r of routes) {
    const params = matchPath(r.path, pathname);
    if (params) {
      return <ParamsCtx.Provider value={params}>{r.element}</ParamsCtx.Provider>;
    }
  }
  return null;
}

export function Link({ to, children, onClick, replace, ...rest }) {
  const { loc, navigate } = useContext(RouterCtx);
  // "#hash" links stay on the current page.
  const href = to.startsWith("#") ? loc.pathname + loc.search + to : to;

  const handle = (e) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === "_blank" ||
      /^(https?:|mailto:|tel:)/.test(to)
    )
      return;
    e.preventDefault();
    navigate(href, { replace });
  };

  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
