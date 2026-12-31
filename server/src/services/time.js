import { httpError } from '../utils/httpError.js';
const BLOCK = 30 * 60 * 1000;

export function timeRange(start, end) {
  const s = Date.parse(start), e = Date.parse(end);
  if (!s || !e || s % BLOCK || e % BLOCK) throw httpError(400, 'Times must be on the hour or half hour');
  if (s < Date.now()) throw httpError(400, 'Start time must be in the future');
  if (e <= s || e - s > 24 * BLOCK) throw httpError(400, 'Book between 30 minutes and 12 hours');
  const timeBlocks = [];
  for (let t = s; t < e; t += BLOCK) timeBlocks.push(new Date(t));
  return { startTime: new Date(s), endTime: new Date(e), timeBlocks, hours: (e - s) / (2 * BLOCK) };
}
