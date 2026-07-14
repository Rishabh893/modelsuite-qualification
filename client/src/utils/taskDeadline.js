const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;

const parseDueDate = (raw) => {
  if (!raw) return null;

  if (DATE_ONLY_RE.test(raw)) {
    const [year, month, day] = raw.split('-').map(Number);
    return new Date(year, month - 1, day, 23, 59, 59, 999);
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const formatTaskDate = (raw) => {
  if (!raw) return null;

  const date = parseDueDate(raw);
  if (!date) return raw;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const getTaskDeadlineState = (raw, now = new Date()) => {
  const dueDate = parseDueDate(raw);
  if (!dueDate) return null;

  const diffMs = dueDate.getTime() - now.getTime();

  if (diffMs < 0) {
    return { tone: 'overdue', label: 'Overdue' };
  }

  if (diffMs <= DAY_IN_MS) {
    return { tone: 'due-soon', label: 'Due in 24h' };
  }

  return null;
};
