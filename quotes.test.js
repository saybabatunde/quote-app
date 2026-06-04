import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getRandomQuote } from './quotes.js';

describe('getRandomQuote()', () => {
  describe('Return value', () => {
    it('should return a string', () => {
      const quote = getRandomQuote();
      expect(typeof quote).toBe('string');
    });

    it('should return a non-empty string', () => {
      const quote = getRandomQuote();
      expect(quote.length).toBeGreaterThan(0);
    });

    it('should return one of the 5 predefined quotes', () => {
      const validQuotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs",
        "Life is what happens when you're busy making other plans. - John Lennon",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "It is during our darkest moments that we must focus to see the light. - Aristotle",
      ];

      const quote = getRandomQuote();
      expect(validQuotes).toContain(quote);
    });
  });

  describe('Randomness', () => {
    it('should return different quotes across multiple calls', () => {
      const quotes = new Set();
      // Call function 50 times to have high probability of getting multiple quotes
      for (let i = 0; i < 50; i++) {
        quotes.add(getRandomQuote());
      }
      // Should get at least 2 different quotes (extremely unlikely to fail randomly)
      expect(quotes.size).toBeGreaterThanOrEqual(2);
    });

    it('should eventually return all available quotes given enough calls', () => {
      const quotes = new Set();
      // Call function enough times to be reasonably confident we get all 5
      for (let i = 0; i < 500; i++) {
        quotes.add(getRandomQuote());
      }
      // Should get all 5 quotes
      expect(quotes.size).toBe(5);
    });
  });

  describe('Consistency', () => {
    it('should be consistent across multiple calls to same quote', () => {
      // Mock Math.random to always return the same value
      const originalRandom = Math.random;
      Math.random = vi.fn(() => 0.5);

      const quote1 = getRandomQuote();
      const quote2 = getRandomQuote();

      expect(quote1).toBe(quote2);

      Math.random = originalRandom;
    });

    it('should handle edge case: Math.random() = 0', () => {
      const originalRandom = Math.random;
      Math.random = vi.fn(() => 0);

      const quote = getRandomQuote();
      expect(typeof quote).toBe('string');
      expect(quote.length).toBeGreaterThan(0);

      Math.random = originalRandom;
    });

    it('should handle edge case: Math.random() close to 1', () => {
      const originalRandom = Math.random;
      Math.random = vi.fn(() => 0.9999);

      const quote = getRandomQuote();
      expect(typeof quote).toBe('string');
      expect(quote.length).toBeGreaterThan(0);

      Math.random = originalRandom;
    });
  });

  describe('No side effects', () => {
    it('should not modify external state', () => {
      // Call function multiple times
      getRandomQuote();
      getRandomQuote();
      getRandomQuote();

      // Function should still work
      const quote = getRandomQuote();
      expect(typeof quote).toBe('string');
    });
  });
});
