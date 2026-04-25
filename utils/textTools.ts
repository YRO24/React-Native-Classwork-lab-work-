/**
 * Text utility functions for Tooly app
 */

export const countWords = (text: string): number => {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
};

export const reverseText = (text: string): string => {
  return text.split('').reverse().join('');
};
