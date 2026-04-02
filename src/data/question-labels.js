/**
 * Board-friendly question labels for the admin dashboard.
 * Maps from the Apps Script question keys to human-readable names.
 * Update these in one place to change labels everywhere.
 */

export const QUESTION_LABELS = {
  'Q1: Overall Experience': 'How would you rate your overall experience?',
  'Q2: Motivation': 'Motivation to continue my recovery journey',
  'Q3: Positive Impact': 'Positive impact on my recovery',
  'Q4: Connected to Others': 'Feeling more connected to others in recovery',
  'Q5: Reduced Stress/Isolation': 'Helped reduce stress, isolation or anxiety',
  'Q6: Felt Safe & Welcomed': 'Felt safe, respected and welcomed',
  'Q7: Satisfaction': 'How satisfied were you with this activity?',
  'Q8: More Supported': 'Feel more supported in my recovery journey',
  'Q9: Likely to Recommend': 'Likely to recommend U&PD to others in recovery',
};

/**
 * Ordered array for consistent rendering.
 */
export const QUESTION_KEYS = Object.keys(QUESTION_LABELS);

/**
 * Convert a raw Apps Script label to a board-friendly label.
 * Falls back to the original label if not found.
 */
export const toBoardLabel = (rawLabel) => QUESTION_LABELS[rawLabel] || rawLabel;

/**
 * Get the question number (1-9) from a raw label like "Q3: Positive Impact"
 */
export const getQuestionNumber = (rawLabel) => {
  const match = rawLabel.match(/^Q(\d+):/);
  return match ? parseInt(match[1], 10) : null;
};
