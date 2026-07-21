export interface YearlyCompoundPoint {
  year: number;
  balance: number;
  deposits: number;
  interest: number;
}

export interface CompoundResult {
  totalValue: number;
  totalDeposits: number;
  totalInterest: number;
  yearlyBreakdown: YearlyCompoundPoint[];
}

export function calculateCompoundInterest(
  principal: number,
  monthlyContribution: number,
  annualRatePercent: number,
  years: number,
  compoundingFrequencyPerYear: number = 12
): CompoundResult {
  const p = Math.max(0, principal);
  const m = Math.max(0, monthlyContribution);
  const r = Math.max(0, annualRatePercent) / 100;
  const y = Math.max(1, Math.min(50, years));
  const n = Math.max(1, compoundingFrequencyPerYear);

  let currentBalance = p;
  let accumulatedDeposits = p;
  const yearlyBreakdown: YearlyCompoundPoint[] = [];

  yearlyBreakdown.push({
    year: 0,
    balance: p,
    deposits: p,
    interest: 0,
  });

  const ratePerPeriod = r / n;
  const totalMonths = y * 12;

  for (let month = 1; month <= totalMonths; month++) {
    // Add monthly contribution at beginning or end of month
    currentBalance += m;
    accumulatedDeposits += m;

    // Apply interest compounding per period
    // If frequency is monthly, interest compounds every month.
    // If annually, compounds every 12 months, etc.
    const monthsPerCompoundingPeriod = 12 / n;
    if (month % monthsPerCompoundingPeriod === 0) {
      const interestForPeriod = currentBalance * ratePerPeriod;
      currentBalance += interestForPeriod;
    }

    if (month % 12 === 0) {
      const yearNum = month / 12;
      yearlyBreakdown.push({
        year: yearNum,
        balance: Math.round(currentBalance * 100) / 100,
        deposits: Math.round(accumulatedDeposits * 100) / 100,
        interest: Math.round((currentBalance - accumulatedDeposits) * 100) / 100,
      });
    }
  }

  const totalValue = Math.round(currentBalance * 100) / 100;
  const totalDeposits = Math.round(accumulatedDeposits * 100) / 100;
  const totalInterest = Math.round((totalValue - totalDeposits) * 100) / 100;

  return {
    totalValue,
    totalDeposits,
    totalInterest,
    yearlyBreakdown,
  };
}

export function formatCurrency(amount: number, locale: string = 'en-US', currency: string = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(val: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(val);
}
