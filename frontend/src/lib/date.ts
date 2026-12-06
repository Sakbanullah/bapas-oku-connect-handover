const pad = (value: number) => value.toString().padStart(2, "0");

const parseIsoDatePart = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) {
    return null;
  }

  const [, year, month, day] = match;
  return {
    year: Number(year),
    month: Number(month),
    day: Number(day),
  };
};

const getDateParts = (value: string | Date) => {
  if (value instanceof Date) {
    return {
      year: value.getFullYear(),
      month: value.getMonth() + 1,
      day: value.getDate(),
    };
  }

  const isoParts = parseIsoDatePart(value);
  if (isoParts) {
    return isoParts;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return {
    year: parsed.getFullYear(),
    month: parsed.getMonth() + 1,
    day: parsed.getDate(),
  };
};

export const formatDateToDmy = (
  value?: string | Date | null,
): string | null => {
  if (value == null || value === "") {
    return null;
  }

  const parts = getDateParts(value);
  if (!parts) {
    return null;
  }

  return `${pad(parts.day)}-${pad(parts.month)}-${parts.year}`;
};
