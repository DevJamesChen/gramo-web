export type DayPoint = {
  i: number;
  weekday: string;
  dateLabel: string;
  protein: number;
  calories: number;
  goalHit: boolean;
};

/** The user's current muscle-gain plan that sets the daily protein goal. */
export const plan = {
  name: "Lean bulk",
  focus: "Build muscle",
  proteinTarget: 150, // g per day
  proteinPerKg: 2.1,
  bodyweightKg: 72,
  calorieTarget: 2200,
  trainingDays: "Mon, Tue, Thu, Fri, Sat",
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// fixed "today" so the history is deterministic (Sunday, Jun 28 2026)
const TODAY = new Date(2026, 5, 28);

function labelsFor(daysAgo: number) {
  const d = new Date(TODAY);
  d.setDate(d.getDate() - daysAgo);
  return {
    weekday: WEEKDAYS[d.getDay()],
    dateLabel: `${MONTHS[d.getMonth()]} ${d.getDate()}`,
  };
}

/**
 * 30 days of protein intake ending today. The story: an inconsistent first
 * couple of weeks, then a locked-in recent stretch hitting the plan every day.
 */
function buildHistory(): DayPoint[] {
  const days: DayPoint[] = [];
  for (let i = 0; i < 30; i++) {
    const wave = Math.sin(i * 1.3) * 10 + Math.cos(i * 0.6) * 6;
    let protein: number;
    if (i >= 18) {
      // recent stretch: dialed in, always at or above the target
      protein = Math.round(158 + wave);
      protein = Math.max(protein, 150 + (i % 3) * 5);
    } else {
      // earlier: building the habit, a mix of hits and misses
      protein = Math.round(110 + (i / 17) * 32 + wave);
    }
    protein = Math.max(92, Math.min(184, protein));
    days.push({
      i,
      ...labelsFor(29 - i),
      protein,
      calories: Math.round(protein * 13 + 320),
      goalHit: protein >= plan.proteinTarget,
    });
  }
  return days;
}

export const dailyHistory = buildHistory();

export type RangeStats = {
  slice: DayPoint[];
  hit: number;
  total: number;
  adherence: number;
  avgProtein: number;
  avgCalories: number;
  best: number;
  streak: number;
};

export function rangeStats(range: number): RangeStats {
  const slice = dailyHistory.slice(-range);
  const hit = slice.filter((d) => d.goalHit).length;
  const avgProtein = Math.round(
    slice.reduce((s, d) => s + d.protein, 0) / slice.length,
  );
  const avgCalories = Math.round(
    slice.reduce((s, d) => s + d.calories, 0) / slice.length,
  );
  const best = Math.max(...slice.map((d) => d.protein));

  // current streak runs back from today across the full history
  let streak = 0;
  for (let i = dailyHistory.length - 1; i >= 0; i--) {
    if (dailyHistory[i].goalHit) streak++;
    else break;
  }

  return {
    slice,
    hit,
    total: slice.length,
    adherence: Math.round((hit / slice.length) * 100),
    avgProtein,
    avgCalories,
    best,
    streak,
  };
}
