const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit", timeZone: "UTC" });

export function shortMonth(month: string) {
  return monthFormatter.format(new Date(`${month}-01T00:00:00Z`));
}

const dayFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// the dates from the API are plain calendar days, so they are shown without any time zone shift
export function shortDate(date: string) {
  return dayFormatter.format(new Date(`${date}T00:00:00Z`));
}
