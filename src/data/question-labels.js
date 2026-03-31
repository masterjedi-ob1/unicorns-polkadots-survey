/**
 * Board-friendly question labels for the admin dashboard.
 * Maps from the Apps Script question keys to human-readable names.
 * Update these in one place to change labels everywhere.
 */

export const QUESTION_LABELS = {
  'Q1: Overall Experience': 'Overall Workshop Experience',
  'Q2: Motivation': 'Recovery Motivation',
  'Q3: Positive Impact': 'Positive Recovery Impact',
  'Q4: Connected to Others': 'Community Connection',
  'Q5: Reduced Stress/Isolation': 'Stress & Isolation Relief',
  'Q6: Felt Safe & Welcomed': 'Safety & Belonging',
  'Q7: Satisfaction': 'Overall Satisfaction',
  'Q8: More Supported': 'Recovery Support',
  'Q9: Likely to Recommend': 'Likelihood to Recommend',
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
