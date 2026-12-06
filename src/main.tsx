import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Sora (variable weight): the headings, the large figures (lengths, prices, degrees) and the wordmark —
// geometric and round like a goniometer's dial. Public Sans (variable weight, with italic): reading
// text, labels, buttons and small figures — plain and very legible, as a clinic's paperwork should be.
import '@fontsource-variable/sora/wght.css';
import '@fontsource-variable/public-sans/wght.css';
import '@fontsource-variable/public-sans/wght-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/range.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
