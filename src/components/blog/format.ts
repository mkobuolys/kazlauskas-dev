const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDate = (iso: string | Date) => dateFormat.format(new Date(iso));

export const formatReadingTime = (minutes?: number) =>
  minutes ? `${Math.max(1, Math.ceil(minutes))} min` : "";
