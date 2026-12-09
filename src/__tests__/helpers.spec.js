import { formatTaskDate } from '../helpers';

describe('formatTaskDate', () => {
  const referenceDate = '15/10/2023'; // Use this as "today" for all tests

  describe('Today', () => {
    it('should return "Today" for today\'s date', () => {
      const result = formatTaskDate('15/10/2023', referenceDate);
      expect(result).toBe('Today');
    });
  });

  describe('Tomorrow', () => {
    it('should return "Tomorrow" for tomorrow\'s date', () => {
      const result = formatTaskDate('16/10/2023', referenceDate);
      expect(result).toBe('Tomorrow');
    });
  });

  describe('In 2 days', () => {
    it('should return "In 2 days" for the day after tomorrow', () => {
      const result = formatTaskDate('17/10/2023', referenceDate);
      expect(result).toBe('In 2 days');
    });
  });

  describe('Within next 7 days', () => {
    it('should return "In 3 days" for 3 days from now', () => {
      const result = formatTaskDate('18/10/2023', referenceDate);
      expect(result).toBe('In 3 days');
    });

    it('should return "In 5 days" for 5 days from now', () => {
      const result = formatTaskDate('20/10/2023', referenceDate);
      expect(result).toBe('In 5 days');
    });

    it('should return "In 7 days" for 7 days from now', () => {
      const result = formatTaskDate('22/10/2023', referenceDate);
      expect(result).toBe('In 7 days');
    });
  });

  describe('Beyond 7 days', () => {
    it('should return the formatted date for dates beyond 7 days', () => {
      const result = formatTaskDate('25/10/2023', referenceDate);
      expect(result).toBe('25/10/2023');
    });

    it('should return the formatted date for dates far in the future', () => {
      const result = formatTaskDate('15/12/2023', referenceDate);
      expect(result).toBe('15/12/2023');
    });
  });

  describe('Overdue dates', () => {
    it('should return "Overdue" for yesterday\'s date', () => {
      const result = formatTaskDate('14/10/2023', referenceDate);
      expect(result).toBe('Overdue');
    });

    it('should return "Overdue" for dates in the past', () => {
      const result = formatTaskDate('01/10/2023', referenceDate);
      expect(result).toBe('Overdue');
    });
  });

  describe('Edge cases', () => {
    it('should return empty string for null', () => {
      expect(formatTaskDate(null, referenceDate)).toBe('');
    });

    it('should return empty string for undefined', () => {
      expect(formatTaskDate(undefined, referenceDate)).toBe('');
    });

    it('should return empty string for empty string', () => {
      expect(formatTaskDate('', referenceDate)).toBe('');
    });
  });

  describe('Without reference date (uses current date)', () => {
    it('should work without reference date parameter', () => {
      // Just verify it doesn't crash and returns a string
      const result = formatTaskDate('15/10/2023');
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
