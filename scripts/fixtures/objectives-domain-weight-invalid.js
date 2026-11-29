/**
 * Fixture: domain midpoints sum to 0.9 (fails #96 domain weight lint).
 */
window.OBJECTIVES_SOURCE = 'https://example.com/fixture';
window.OBJECTIVES_VERIFIED = '2026-11-29';
window.OBJECTIVES = [
  { id: '1a', domain: 1, title: 'One', weight: 0.45 },
  { id: '2a', domain: 2, title: 'Two', weight: 0.45 },
];