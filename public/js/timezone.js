// Small helper to compute "H:MM America/Chicago on date X" as a real UTC
// instant, correctly handling the CDT->CST fall-back that happens partway
// through every NFL season. No date library needed - just the browser's
// built-in Intl timezone database.
export function chicagoTimeToUTC(isoDate, hour24 = 12, minute = 0) {
  // isoDate: "YYYY-MM-DD" (the date, as a local Chicago calendar date)
  const [y, m, d] = isoDate.split("-").map(Number);

  // Start with a guess (assume CDT, UTC-5) then refine.
  let guessUTC = Date.UTC(y, m - 1, d, hour24 + 5, minute, 0);

  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  for (let i = 0; i < 4; i++) {
    const parts = Object.fromEntries(fmt.formatToParts(new Date(guessUTC)).map((p) => [p.type, p.value]));
    const localHour = Number(parts.hour === "24" ? "0" : parts.hour) + Number(parts.minute) / 60;
    const targetHour = hour24 + minute / 60;
    const diffMinutes = (targetHour - localHour) * 60;
    if (Math.abs(diffMinutes) < 1) break;
    guessUTC += diffMinutes * 60000;
  }

  return new Date(guessUTC);
}

export function chicagoNoonToUTC(isoDate) {
  return chicagoTimeToUTC(isoDate, 12, 0);
}

export function weekDeadlineDate(seasonStartSunday, week) {
  const start = new Date(seasonStartSunday + "T00:00:00Z");
  start.setUTCDate(start.getUTCDate() + (week - 1) * 7);
  const iso = start.toISOString().slice(0, 10);
  return chicagoNoonToUTC(iso);
}
