const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const steps: [Intl.RelativeTimeFormatUnit, number][] = [
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

// "5 minutes ago", only used after the data has loaded in the browser
export function timeAgo(date: string) {
  const seconds = Math.round((new Date(date).getTime() - Date.now()) / 1000);

  for (const [unit, size] of steps) {
    if (Math.abs(seconds) >= size) return formatter.format(Math.round(seconds / size), unit);
  }
  return "just now";
}
