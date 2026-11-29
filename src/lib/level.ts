export function getEngineeringLevel(now = new Date()) {
  const year = now.getFullYear();
  const anniversaryYear = now < new Date(year, 8, 1) ? year - 1 : year;
  const start = new Date(anniversaryYear, 8, 1).getTime();
  const next = new Date(anniversaryYear + 1, 8, 1).getTime();

  return {
    years: Math.max(0, anniversaryYear - 2009),
    progress: Math.max(0, Math.min(1, (now.getTime() - start) / (next - start))),
  };
}
