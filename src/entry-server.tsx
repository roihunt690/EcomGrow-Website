import { renderToString } from 'react-dom/server';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import App from './App';

export function render(url: string): { html: string; helmetContext: HelmetServerState } {
  const helmetContext: { helmet?: HelmetServerState } = {};

  if (typeof window === 'undefined') {
    (global as Record<string, unknown>).window = {
      location: { pathname: url },
      history: { pushState: () => {} },
      addEventListener: () => {},
      removeEventListener: () => {},
      scrollTo: () => {},
      dispatchEvent: () => {},
    };
  } else {
    (window as Window & { location: { pathname: string } }).location = { ...window.location, pathname: url };
  }

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <App />
    </HelmetProvider>
  );

  return { html, helmetContext: helmetContext.helmet as HelmetServerState };
}
