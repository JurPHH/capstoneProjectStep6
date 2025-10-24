import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// Some libs (like react-router) expect these in JSDOM
if (!global.TextEncoder) global.TextEncoder = TextEncoder;
if (!global.TextDecoder) global.TextDecoder = TextDecoder;

// Mock window.matchMedia used in dark-mode logic
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, 
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// Silence console.error for React act warnings to keep test logs clean
const origError = console.error;
console.error = (...args) => {
  const msg = (args[0] || '').toString();
  if (msg.includes('Warning: An update to') || msg.includes('act')) return;
  origError(...args);
};
