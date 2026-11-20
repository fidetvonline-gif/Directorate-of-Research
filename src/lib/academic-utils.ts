/**
 * Calculates the letter grade based on a numerical score (0-100).
 * 
 * Grading Scale:
 * 70 - 100: A
 * 60 - 69:  B
 * 50 - 59:  C
 * 45 - 49:  D
 * 40 - 44:  E
 * 0 - 39:   F
 * 
 * @param score The numerical score to evaluate
 * @returns The corresponding letter grade (A, B, C, D, E, F)
 */
export function calculateGrade(score: number): string {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 45) return 'D';
  if (score >= 40) return 'E';
  return 'F';
}

/**
 * Calculates the Grade Point (GP) based on the letter grade.
 * 
 * @param grade The letter grade
 * @returns The numerical grade point (5.0 scale)
 */
export function calculateGP(grade: string): number {
  switch (grade.toUpperCase()) {
    case 'A': return 5.0;
    case 'B': return 4.0;
    case 'C': return 3.0;
    case 'D': return 2.0;
    case 'E': return 1.0;
    case 'F': return 0.0;
    default: return 0.0;
  }
}

/**
 * Calculates the GPA based on a list of results.
 * 
 * @param results List of result objects containing grade and units
 * @returns The calculated GPA (0.0 - 5.0)
 */
export function calculateGPA(results: any[]): string {
  if (!results || results.length === 0) return '0.00';

  let totalPoints = 0;
  let totalUnits = 0;

  results.forEach(res => {
    const units = res.courses?.units || 0;
    const gp = calculateGP(res.grade);
    totalPoints += (gp * units);
    totalUnits += units;
  });

  if (totalUnits === 0) return '0.00';
  return (totalPoints / totalUnits).toFixed(2);
}

/**
 * Gets the current academic session string (e.g., "2026 / 2027").
 * It updates automatically every year based on the current calendar year.
 * 
 * @returns The current academic session string
 */
export function getCurrentSession(): string {
  const now = new Date();
  const year = now.getFullYear();
  return `${year} / ${year + 1}`;
}
