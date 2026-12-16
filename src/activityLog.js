/**
 * Activity log without a database.
 *
 * Layers (host stack):
 * 1. Seed JSON in the repo  — src/data/activityLog.json (committed baseline)
 * 2. Browser localStorage   — key below (runtime appends on this machine)
 * 3. (Later) folder NDJSON  — same shape, via File System Access / sync folder
 *
 * Each event: { userId, date: 'YYYY-MM-DD', n, channel?, source? }
 */
import seed from './data/activityLog.json';

export const ACTIVITY_STORAGE_KEY = 'jackholding-activity-log';

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatDayKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function readLocalEvents() {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Append one runtime event (no server). */
export function appendActivityEvent(event) {
  const list = readLocalEvents();
  const row = {
    userId: String(event.userId || ''),
    date: String(event.date || formatDayKey(new Date())),
    n: Math.max(1, Number(event.n) || 1),
    channel: String(event.channel || 'host'),
    source: 'localStorage',
    at: new Date().toISOString(),
  };
  if (!row.userId || !row.date) return false;
  list.push(row);
  localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(list.slice(-2000)));
  return true;
}

export function listActivityUsers() {
  return Array.isArray(seed.users) ? seed.users.map((u) => ({ ...u })) : [];
}

export function listActivityChannels() {
  return Array.isArray(seed.channels) ? [...seed.channels] : ['all'];
}

/**
 * Merge seed days + localStorage into { 'YYYY-MM-DD': count } for one user/channel.
 */
export function activityCountsForUser(userId, channel = 'all') {
  const uid = String(userId || '');
  const ch = String(channel || 'all');
  const map = Object.create(null);

  const seedDays = seed.days?.[uid] || {};
  Object.entries(seedDays).forEach(([day, cell]) => {
    const n = typeof cell === 'number' ? cell : Number(cell?.n) || 0;
    const cellCh = typeof cell === 'object' && cell?.channel ? String(cell.channel) : 'host';
    if (ch !== 'all' && cellCh !== ch) return;
    if (n <= 0) return;
    map[day] = (map[day] || 0) + n;
  });

  readLocalEvents().forEach((ev) => {
    if (String(ev.userId) !== uid) return;
    if (ch !== 'all' && String(ev.channel || 'host') !== ch) return;
    const day = String(ev.date || '');
    const n = Number(ev.n) || 0;
    if (!day || n <= 0) return;
    map[day] = (map[day] || 0) + n;
  });

  return map;
}

/** Last 53 weeks ending today (GitHub-style columns = weeks). */
export function buildHeatmapWeeks(counts, endDate = new Date()) {
  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);
  // Align end to Saturday of current week (columns Sun→Sat like GitHub: start Sunday)
  const endDow = end.getDay(); // 0 Sun
  const start = new Date(end);
  start.setDate(start.getDate() - endDow - 52 * 7);

  const weeks = [];
  const cursor = new Date(start);
  for (let w = 0; w < 53; w += 1) {
    const days = [];
    for (let d = 0; d < 7; d += 1) {
      const key = formatDayKey(cursor);
      const n = Number(counts[key]) || 0;
      days.push({
        key,
        date: new Date(cursor),
        n,
        level: activityLevel(n),
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(days);
  }
  return weeks;
}

export function activityLevel(n) {
  const v = Number(n) || 0;
  if (v <= 0) return 0;
  if (v < 20) return 1;
  if (v < 50) return 2;
  if (v < 100) return 3;
  return 4;
}

export function activityStats(counts) {
  const entries = Object.entries(counts || {})
    .map(([day, n]) => ({ day, n: Number(n) || 0 }))
    .filter((e) => e.n > 0)
    .sort((a, b) => a.day.localeCompare(b.day));

  const total = entries.reduce((s, e) => s + e.n, 0);

  let mostDay = null;
  entries.forEach((e) => {
    if (!mostDay || e.n > mostDay.n) mostDay = e;
  });

  const byMonth = Object.create(null);
  entries.forEach((e) => {
    const m = e.day.slice(0, 7);
    byMonth[m] = (byMonth[m] || 0) + e.n;
  });
  let mostMonth = null;
  Object.entries(byMonth).forEach(([m, n]) => {
    if (!mostMonth || n > mostMonth.n) mostMonth = { month: m, n };
  });

  let longest = 0;
  let current = 0;
  let run = 0;
  const daySet = new Set(entries.map((e) => e.day));
  if (entries.length) {
    const from = new Date(`${entries[0].day}T00:00:00`);
    const to = new Date();
    to.setHours(0, 0, 0, 0);
    const cursor = new Date(from);
    while (cursor <= to) {
      const key = formatDayKey(cursor);
      if (daySet.has(key)) {
        run += 1;
        longest = Math.max(longest, run);
      } else {
        run = 0;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    // current streak ending today / yesterday
    const today = formatDayKey(to);
    const y = new Date(to);
    y.setDate(y.getDate() - 1);
    const yesterday = formatDayKey(y);
    let tip = daySet.has(today) ? to : (daySet.has(yesterday) ? y : null);
    current = 0;
    if (tip) {
      const c = new Date(tip);
      while (daySet.has(formatDayKey(c))) {
        current += 1;
        c.setDate(c.getDate() - 1);
      }
    }
  }

  return {
    total,
    mostActiveDay: mostDay,
    mostActiveMonth: mostMonth,
    longestStreak: longest,
    currentStreak: current,
  };
}

export function monthLabelsForWeeks(weeks) {
  const labels = [];
  let last = '';
  weeks.forEach((week, wi) => {
    const first = week[0]?.date;
    if (!first) return;
    const label = first.toLocaleDateString(undefined, { month: 'short' });
    if (label !== last) {
      labels.push({ index: wi, label });
      last = label;
    }
  });
  return labels;
}

export const activityMeta = {
  title: seed.title || 'Activity',
  metricLabel: seed.metricLabel || 'Events',
  note: seed.note || '',
};
