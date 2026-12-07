import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom has neither of these
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IO);
Element.prototype.scrollIntoView = vi.fn();
