import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// jsdom 28+ defines HTMLElement.prototype.focus as a getter-only property,
// which breaks react-aria's global focus visible setup. Make it writable.
if (typeof HTMLElement !== 'undefined') {
  const desc = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    'focus'
  );
  if (desc && !desc.writable) {
    Object.defineProperty(HTMLElement.prototype, 'focus', {
      configurable: true,
      writable: true,
      value: desc.value ?? desc.get?.call(HTMLElement.prototype),
    });
  }
}

afterEach(() => {
  cleanup();
});
