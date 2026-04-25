/**
 * Unit test for text utility functions
 * Minimal test suite for Jest
 */

import { countWords, reverseText } from '../utils/textTools';

describe('textTools - Text Utilities', () => {
  describe('countWords', () => {
    it('counts words correctly', () => {
      expect(countWords('Hello world')).toBe(2);
    });

    it('handles single word', () => {
      expect(countWords('Tooly')).toBe(1);
    });

    it('handles empty string', () => {
      expect(countWords('')).toBe(0);
    });
  });

  describe('reverseText', () => {
    it('reverses text correctly', () => {
      expect(reverseText('Hello')).toBe('olleH');
    });

    it('reverses word "Tooly"', () => {
      expect(reverseText('Tooly')).toBe('ylooT');
    });
  });
});
