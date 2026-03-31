export const ANCHOR_RATING = {
  low: 'Not at all',
  high: 'Extremely',
};

export const ANCHOR_AGREEMENT = {
  low: 'Strongly Disagree',
  high: 'Strongly Agree',
};

export const QUESTIONS = [
  {
    id: 1,
    text: 'How would you rate your overall experience with our workshop today?',
    anchors: ANCHOR_RATING,
  },
  {
    id: 2,
    text: 'This activity increased my motivation to continue on a successful recovery journey.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 3,
    text: 'This activity had a positive impact on my recovery.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 4,
    text: 'After participation, I feel more connected to others in recovery.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 5,
    text: 'This activity/workshop helped reduce my feelings of stress, isolation or anxiety.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 6,
    text: 'I felt safe, respected, and welcomed during this activity.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 7,
    text: 'How satisfied were you with this activity?',
    anchors: ANCHOR_RATING,
  },
  {
    id: 8,
    text: 'I feel more supported in my recovery journey as a result of my participation in this activity.',
    anchors: ANCHOR_AGREEMENT,
  },
  {
    id: 9,
    text: 'How likely are you to recommend the Unicorns & Polka Dots programs to others in recovery?',
    anchors: ANCHOR_RATING,
  },
];

export const WORKSHOP_TYPES = [
  'Art Therapy',
  'Credit Repair',
  'Budgeting & Money Management',
  'Self-Defense',
  'Yoga & Mindfulness',
  'Overcoming & Navigating Fear',
  'Distraction Management',
  'Networking & Relationship Building',
  'Community Awareness Event',
  'Firewalking',
  'Other',
];
