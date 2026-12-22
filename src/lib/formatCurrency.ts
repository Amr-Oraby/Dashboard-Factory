const SAR_ALIASES = new Set(["sar", "ر.س", "ر.س.", "ريال سعودي", "ريال"]);

export interface FormatMoneyOptions {
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export type FormatCurrencyOptions = FormatMoneyOptions;

/**
 * Formats a money number into the standard dashboard shape:
 * - Arabic (`ar`): Arabic-Indic digits with baseline `,` and `.` (e.g. `١,٣٢٤,٢٤٢.٥٠`)
 * - English (`en`): Latin digits with `,` and `.` (e.g. `1,324,242.50`)
 */
export function formatMoneyNumber(
  amount: number,
  locale = "ar",
  options: FormatMoneyOptions = {},
): string {
  const isArabic = locale.toLowerCase().startsWith("ar");
  const minimumFractionDigits = options.minimumFractionDigits ?? 2;
  const maximumFractionDigits = options.maximumFractionDigits ?? 2;

  const rawFormatted = amount.toLocaleString(
    isArabic ? "ar-SA-u-nu-arab" : "en-US",
    {
      minimumFractionDigits,
      maximumFractionDigits,
    },
  );

  // Use standard "," thousands separator and "." decimal point for clean baseline alignment
  return isArabic
    ? rawFormatted.replace(/\u066c/g, ",").replace(/\u066b/g, ".")
    : rawFormatted;
}

/**
 * Formats a monetary amount with its currency symbol according to the active locale.
 * For Saudi Riyal ("SAR" / "ر.س" / "ريال سعودي"), renders "ر.س" with Arabic-Indic
 * digits in Arabic locales and "SAR" with Latin digits in English locales.
 */
export function formatCurrency(
  amount: number,
  currency: string,
  locale = "ar",
  options: FormatCurrencyOptions = {},
): string {
  const isArabic = locale.toLowerCase().startsWith("ar");
  const isSar = SAR_ALIASES.has(currency.trim().toLowerCase());
  const formattedNumber = formatMoneyNumber(amount, locale, options);
  const symbol = isSar ? (isArabic ? "ر.س" : "SAR") : currency;

  return `${formattedNumber} ${symbol}`;
}
