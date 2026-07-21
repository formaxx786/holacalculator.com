export const calculatorRegistry = {
  "mortgage": {
    category: "finance",
    title: "Mortgage",
    inputs: [
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 300000 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 30 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ],
    calculate: (values) => {
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return `Monthly Payment: $${monthly.toFixed(2)}`;
    }
  },
  "compound-interest": {
    category: "finance",
    title: "Compound Interest",
    inputs: [
      { id: "principal", label: "Initial Investment ($)", type: "number", default: 10000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 7 },
      { id: "years", label: "Years to Grow", type: "number", default: 10 },
      { id: "contribution", label: "Monthly Contribution ($)", type: "number", default: 500 }
    ],
    calculate: (values) => {
      const p = values.principal;
      const r = (values.rate / 100);
      const t = values.years;
      const c = values.contribution;
      const n = 12;
      
      const principalFV = p * Math.pow(1 + r/n, n * t);
      const contributionFV = r === 0 ? c * n * t : c * (Math.pow(1 + r/n, n * t) - 1) / (r/n);
      const totalBalance = principalFV + contributionFV;
      
      return `Total Balance: $${totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "percentage": {
    category: "math",
    title: "Percentage",
    inputs: [
      { id: "percent", label: "What is (%)", type: "number", default: 20 },
      { id: "number", label: "of", type: "number", default: 150 }
    ],
    calculate: (values) => {
      const res = (values.percent / 100) * values.number;
      return `Result: ${res.toFixed(2)}`;
    }
  },
  "bmi": {
    category: "health",
    title: "BMI Calculator",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "height", label: "Height (cm)", type: "number", default: 170 }
    ],
    calculate: (values) => {
      const w = values.weight;
      const h = values.height / 100;
      if (h <= 0) return "Invalid height";
      const bmi = w / (h * h);
      let status = "Obese";
      if (bmi < 18.5) status = "Underweight";
      else if (bmi < 24.9) status = "Normal";
      else if (bmi < 29.9) status = "Overweight";
      return `BMI: ${bmi.toFixed(1)} (${status})`;
    }
  },
  "auto-loan": {
    category: "finance",
    title: "Auto Loan",
    inputs: [
      { id: "price", label: "Vehicle Price ($)", type: "number", default: 30000 },
      { id: "down", label: "Down Payment ($)", type: "number", default: 5000 },
      { id: "months", label: "Loan Term (Months)", type: "number", default: 60 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ],
    calculate: (values) => {
      const p = values.price - values.down;
      if (p <= 0) return "Monthly Payment: $0.00 (Fully paid off)";
      const r = (values.rate / 100) / 12;
      const n = values.months;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return `Monthly Payment: $${monthly.toFixed(2)}`;
    }
  },
  "calorie": {
    category: "health",
    title: "Calorie Burn",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "minutes", label: "Exercise Duration (mins)", type: "number", default: 30 },
      { id: "met", label: "MET Value (e.g. Running=9.8)", type: "number", default: 9.8 }
    ],
    calculate: (values) => {
      const burned = (values.met * values.weight * 3.5) / 200 * values.minutes;
      return `Calories Burned: ${Math.round(burned)} kcal`;
    }
  },
  "gpa": {
    category: "other",
    title: "GPA Calculator",
    inputs: [
      { id: "grade1", label: "Class 1 (0-4)", type: "number", default: 4 },
      { id: "credit1", label: "Credits 1", type: "number", default: 3 },
      { id: "grade2", label: "Class 2 (0-4)", type: "number", default: 3.5 },
      { id: "credit2", label: "Credits 2", type: "number", default: 4 }
    ],
    calculate: (values) => {
      const totalPoints = (values.grade1 * values.credit1) + (values.grade2 * values.credit2);
      const totalCredits = values.credit1 + values.credit2;
      if (totalCredits === 0) return "GPA: 0.00";
      return `GPA: ${(totalPoints / totalCredits).toFixed(2)}`;
    }
  },
  "scientific": {
    category: "math",
    title: "Scientific",
    inputs: [
      { id: "val", label: "Value (x)", type: "number", default: 2 }
    ],
    calculate: (values) => {
      const x = values.val;
      return `x² = ${x*x}, √x = ${x>=0 ? Math.sqrt(x).toFixed(4) : 'NaN'}, ln(x) = ${x>0 ? Math.log(x).toFixed(4) : 'NaN'}`;
    }
  },
  "amortization": {
    category: "finance",
    title: "Amortization Calculator",
    inputs: [
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 300000 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 30 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ],
    calculate: (values) => {
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPaid = monthly * n;
      const totalInterest = totalPaid - p;
      return `Total Interest Paid: $${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  // ── Finance: Real Estate stubs → real logic ───────────────────────────────
  "mortgage-payoff": {
    category: "finance",
    title: "Mortgage Payoff Calculator",
    description: "See how extra payments shorten your loan and cut total interest paid.",
    inputs: [
      { id: "balance", label: "Remaining Balance ($)", type: "number", min: 1000, max: 2000000, step: 1000, default: 280000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 6.5 },
      { id: "payment", label: "Regular Monthly Payment ($)", type: "number", min: 100, max: 20000, step: 50, default: 1770 },
      { id: "extra", label: "Extra Monthly Payment ($)", type: "number", min: 0, max: 5000, step: 50, default: 200 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      const pmt = v.payment;
      const extraPmt = v.extra;
      if (pmt <= v.balance * r) return "Payment too low to cover interest";
      // Without extra
      const mNoExtra = -Math.log(1 - (v.balance * r) / pmt) / Math.log(1 + r);
      const interestNoExtra = (pmt * mNoExtra) - v.balance;
      // With extra
      const mExtra = -Math.log(1 - (v.balance * r) / (pmt + extraPmt)) / Math.log(1 + r);
      const interestExtra = ((pmt + extraPmt) * mExtra) - v.balance;
      const savedMonths = Math.floor(mNoExtra - mExtra);
      const savedInterest = interestNoExtra - interestExtra;
      return `Payoff in: ${Math.ceil(mExtra)} months\nSaved: ${savedMonths} months early\nInterest saved: $${savedInterest.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "house-affordability": {
    category: "finance",
    title: "House Affordability Calculator",
    description: "Find out how much house you can afford based on income and debts.",
    inputs: [
      { id: "income", label: "Annual Gross Income ($)", type: "number", min: 10000, max: 2000000, step: 5000, default: 80000 },
      { id: "monthly_debt", label: "Monthly Debt Payments ($)", type: "number", min: 0, max: 10000, step: 50, default: 500 },
      { id: "down", label: "Down Payment ($)", type: "number", min: 0, max: 500000, step: 5000, default: 60000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 6.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", min: 5, max: 30, step: 5, default: 30 }
    ],
    calculate: (v) => {
      // 28% front-end ratio: max PITI = 28% of gross monthly income
      const monthlyIncome = v.income / 12;
      const maxPITI = monthlyIncome * 0.28;
      // 36% back-end ratio: max total debt = 36%
      const maxBackEnd = monthlyIncome * 0.36;
      const maxPITI2 = maxBackEnd - v.monthly_debt;
      const maxMonthlyPmt = Math.min(maxPITI, maxPITI2);
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const maxLoan = r === 0 ? maxMonthlyPmt * n : maxMonthlyPmt * ((1 - Math.pow(1 + r, -n)) / r);
      const maxPrice = maxLoan + v.down;
      return `Max Home Price: $${maxPrice.toLocaleString('en-US', {maximumFractionDigits: 0})}\nMax Loan: $${maxLoan.toLocaleString('en-US', {maximumFractionDigits: 0})}\nEst. Monthly Payment: $${maxMonthlyPmt.toFixed(2)}`;
    }
  },
  "refinance": {
    category: "finance",
    title: "Refinance Calculator",
    description: "Estimate monthly savings and break-even point when refinancing.",
    inputs: [
      { id: "balance", label: "Current Loan Balance ($)", type: "number", min: 10000, max: 2000000, step: 5000, default: 250000 },
      { id: "old_rate", label: "Current Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 7.5 },
      { id: "new_rate", label: "New Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 6.0 },
      { id: "years", label: "New Loan Term (Years)", type: "number", min: 5, max: 30, step: 5, default: 30 },
      { id: "closing", label: "Closing Costs ($)", type: "number", min: 0, max: 20000, step: 500, default: 5000 }
    ],
    calculate: (v) => {
      const n = v.years * 12;
      const rOld = (v.old_rate / 100) / 12;
      const rNew = (v.new_rate / 100) / 12;
      const oldPmt = rOld === 0 ? v.balance / n : (v.balance * rOld * Math.pow(1 + rOld, n)) / (Math.pow(1 + rOld, n) - 1);
      const newPmt = rNew === 0 ? v.balance / n : (v.balance * rNew * Math.pow(1 + rNew, n)) / (Math.pow(1 + rNew, n) - 1);
      const monthlySavings = oldPmt - newPmt;
      const breakeven = monthlySavings > 0 ? Math.ceil(v.closing / monthlySavings) : 9999;
      return `New Monthly Payment: $${newPmt.toFixed(2)}\nMonthly Savings: $${monthlySavings.toFixed(2)}\nBreak-even: ${breakeven} months`;
    }
  },
  "rental-property": {
    category: "finance",
    title: "Rental Property Calculator",
    description: "Evaluate the profitability and cash flow of a rental property.",
    inputs: [
      { id: "price", label: "Property Price ($)", type: "number", min: 50000, max: 5000000, step: 10000, default: 300000 },
      { id: "down", label: "Down Payment (%)", type: "number", min: 3, max: 100, step: 1, default: 20 },
      { id: "rate", label: "Mortgage Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 6.5 },
      { id: "rent", label: "Monthly Rent ($)", type: "number", min: 100, max: 20000, step: 50, default: 2200 },
      { id: "expenses", label: "Monthly Expenses ($)", type: "number", min: 0, max: 5000, step: 50, default: 400 }
    ],
    calculate: (v) => {
      const downAmt = v.price * (v.down / 100);
      const loan = v.price - downAmt;
      const r = (v.rate / 100) / 12;
      const n = 30 * 12;
      const mortgage = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const cashFlow = v.rent - mortgage - v.expenses;
      const annualRent = v.rent * 12;
      const capRate = ((annualRent - v.expenses * 12) / v.price) * 100;
      const coc = ((cashFlow * 12) / downAmt) * 100;
      return `Monthly Cash Flow: $${cashFlow.toFixed(2)}\nCap Rate: ${capRate.toFixed(2)}%\nCash-on-Cash Return: ${coc.toFixed(2)}%`;
    }
  },
  "apr": {
    category: "finance",
    title: "APR Calculator",
    description: "Calculate the true annual percentage rate including all fees.",
    inputs: [
      { id: "loan", label: "Loan Amount ($)", type: "number", min: 1000, max: 2000000, step: 1000, default: 200000 },
      { id: "rate", label: "Nominal Interest Rate (%)", type: "number", min: 0.1, max: 30, step: 0.05, default: 6.5 },
      { id: "fees", label: "Total Loan Fees ($)", type: "number", min: 0, max: 50000, step: 100, default: 4000 },
      { id: "years", label: "Loan Term (Years)", type: "number", min: 1, max: 30, step: 1, default: 30 }
    ],
    calculate: (v) => {
      const n = v.years * 12;
      const r = (v.rate / 100) / 12;
      const pmt = r === 0 ? v.loan / n : (v.loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const netLoan = v.loan - v.fees;
      // Find APR via Newton-Raphson
      let aprGuess = v.rate / 100 / 12;
      for (let i = 0; i < 100; i++) {
        const f = pmt * (1 - Math.pow(1 + aprGuess, -n)) / aprGuess - netLoan;
        const df = pmt * ((1 - Math.pow(1 + aprGuess, -n)) / (aprGuess * aprGuess) - n * Math.pow(1 + aprGuess, -n - 1) / aprGuess);
        aprGuess -= f / df;
        if (Math.abs(f) < 0.01) break;
      }
      const apr = aprGuess * 12 * 100;
      return `APR: ${apr.toFixed(3)}%\nNominal Rate: ${v.rate.toFixed(2)}%\nMonthly Payment: $${pmt.toFixed(2)}`;
    }
  },
  "fha-loan": {
    category: "finance",
    title: "FHA Loan Calculator",
    description: "Calculate FHA loan payments including MIP (Mortgage Insurance Premium).",
    inputs: [
      { id: "price", label: "Home Price ($)", type: "number", min: 50000, max: 1500000, step: 5000, default: 300000 },
      { id: "down", label: "Down Payment (%)", type: "number", min: 3.5, max: 20, step: 0.5, default: 3.5 },
      { id: "rate", label: "Interest Rate (%)", type: "number", min: 0.1, max: 15, step: 0.05, default: 6.75 },
      { id: "years", label: "Loan Term (Years)", type: "number", min: 15, max: 30, step: 15, default: 30 }
    ],
    calculate: (v) => {
      const downAmt = v.price * (v.down / 100);
      const baseLoan = v.price - downAmt;
      const ufmip = baseLoan * 0.0175; // Upfront MIP 1.75%
      const totalLoan = baseLoan + ufmip;
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? totalLoan / n : (totalLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const annualMIP = baseLoan * 0.0055; // Annual MIP 0.55%
      const monthlyMIP = annualMIP / 12;
      const total = pmt + monthlyMIP;
      return `Monthly P&I: $${pmt.toFixed(2)}\nMonthly MIP: $${monthlyMIP.toFixed(2)}\nTotal Monthly: $${total.toFixed(2)}\nUpfront MIP: $${ufmip.toFixed(2)}`;
    }
  },
  "va-mortgage": {
    category: "finance",
    title: "VA Mortgage Calculator",
    description: "Calculate VA loan payments with the funding fee for veterans.",
    inputs: [
      { id: "price", label: "Home Price ($)", type: "number", min: 50000, max: 2000000, step: 5000, default: 350000 },
      { id: "down", label: "Down Payment (%)", type: "number", min: 0, max: 20, step: 0.5, default: 0 },
      { id: "rate", label: "Interest Rate (%)", type: "number", min: 0.1, max: 15, step: 0.05, default: 6.25 },
      { id: "years", label: "Loan Term (Years)", type: "number", min: 10, max: 30, step: 5, default: 30 },
      { id: "firstUse", label: "First-Time Use (1=Yes, 2=No)", type: "number", min: 1, max: 2, step: 1, default: 1 }
    ],
    calculate: (v) => {
      const downAmt = v.price * (v.down / 100);
      const baseLoan = v.price - downAmt;
      const fundingFeeRate = v.firstUse === 1 ? (v.down >= 10 ? 0.0125 : v.down >= 5 ? 0.015 : 0.0215) : (v.down >= 10 ? 0.0125 : v.down >= 5 ? 0.015 : 0.036);
      const fundingFee = baseLoan * fundingFeeRate;
      const totalLoan = baseLoan + fundingFee;
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? totalLoan / n : (totalLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return `Monthly Payment: $${pmt.toFixed(2)}\nVA Funding Fee: $${fundingFee.toFixed(2)}\nTotal Loan: $${totalLoan.toLocaleString('en-US', {maximumFractionDigits: 0})}`;
    }
  },
  "home-equity": {
    category: "finance",
    title: "Home Equity Loan Calculator",
    description: "Calculate home equity loan payments based on your available equity.",
    inputs: [
      { id: "homeValue", label: "Home Value ($)", type: "number", min: 50000, max: 5000000, step: 10000, default: 500000 },
      { id: "owed", label: "Amount Still Owed ($)", type: "number", min: 0, max: 2000000, step: 5000, default: 200000 },
      { id: "rate", label: "Loan Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 8.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", min: 1, max: 30, step: 1, default: 10 }
    ],
    calculate: (v) => {
      const equity = v.homeValue - v.owed;
      const maxLoan = equity * 0.85; // 85% LTV limit
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? maxLoan / n : (maxLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return `Available Equity: $${equity.toLocaleString('en-US', {maximumFractionDigits: 0})}\nMax Loan (85% LTV): $${maxLoan.toLocaleString('en-US', {maximumFractionDigits: 0})}\nMonthly Payment: $${pmt.toFixed(2)}`;
    }
  },
  "heloc": {
    category: "finance",
    title: "HELOC Calculator",
    description: "Calculate interest-only payments during your HELOC draw period.",
    inputs: [
      { id: "homeValue", label: "Home Value ($)", type: "number", min: 50000, max: 5000000, step: 10000, default: 500000 },
      { id: "owed", label: "Mortgage Balance ($)", type: "number", min: 0, max: 2000000, step: 5000, default: 200000 },
      { id: "draw", label: "Amount Drawn ($)", type: "number", min: 1000, max: 500000, step: 5000, default: 50000 },
      { id: "rate", label: "HELOC Rate (%)", type: "number", min: 0.1, max: 25, step: 0.05, default: 9.0 }
    ],
    calculate: (v) => {
      const equity = v.homeValue - v.owed;
      const maxLine = Math.min(equity * 0.85, 500000);
      const interestOnly = (v.draw * (v.rate / 100)) / 12;
      return `Available Line: $${maxLine.toLocaleString('en-US', {maximumFractionDigits: 0})}\nInterest-Only Payment: $${interestOnly.toFixed(2)}/mo\nAnnual Interest Cost: $${(interestOnly * 12).toFixed(2)}`;
    }
  },
  "down-payment": {
    category: "finance",
    title: "Down Payment Calculator",
    description: "Calculate how long to save for a down payment on a home.",
    inputs: [
      { id: "homePrice", label: "Target Home Price ($)", type: "number", min: 50000, max: 5000000, step: 10000, default: 400000 },
      { id: "downPercent", label: "Down Payment (%)", type: "number", min: 3, max: 50, step: 1, default: 20 },
      { id: "saved", label: "Already Saved ($)", type: "number", min: 0, max: 500000, step: 1000, default: 20000 },
      { id: "monthly", label: "Monthly Savings ($)", type: "number", min: 100, max: 20000, step: 100, default: 1500 }
    ],
    calculate: (v) => {
      const target = v.homePrice * (v.downPercent / 100);
      const remaining = Math.max(0, target - v.saved);
      const months = remaining <= 0 ? 0 : Math.ceil(remaining / v.monthly);
      const years = Math.floor(months / 12);
      const remMonths = months % 12;
      return `Down Payment Goal: $${target.toLocaleString('en-US', {maximumFractionDigits: 0})}\nRemaining to Save: $${remaining.toLocaleString('en-US', {maximumFractionDigits: 0})}\nTime to Goal: ${years}y ${remMonths}m`;
    }
  },
  "rent-vs-buy": {
    category: "finance",
    title: "Rent vs. Buy Calculator",
    description: "Compare the 5-year total cost of renting vs buying a home.",
    inputs: [
      { id: "rent", label: "Monthly Rent ($)", type: "number", min: 100, max: 20000, step: 50, default: 2000 },
      { id: "homePrice", label: "Home Price ($)", type: "number", min: 50000, max: 5000000, step: 10000, default: 400000 },
      { id: "down", label: "Down Payment (%)", type: "number", min: 3, max: 50, step: 1, default: 20 },
      { id: "rate", label: "Mortgage Rate (%)", type: "number", min: 0.1, max: 20, step: 0.05, default: 6.5 },
      { id: "appreciation", label: "Annual Home Appreciation (%)", type: "number", min: 0, max: 15, step: 0.5, default: 3 }
    ],
    calculate: (v) => {
      const years = 5;
      const downAmt = v.homePrice * (v.down / 100);
      const loan = v.homePrice - downAmt;
      const r = (v.rate / 100) / 12;
      const n = 30 * 12;
      const pmt = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalBuyPayments = pmt * years * 12;
      const closingCosts = v.homePrice * 0.03;
      const futureValue = v.homePrice * Math.pow(1 + v.appreciation / 100, years);
      const equityGained = futureValue - v.homePrice;
      const netBuyCost = totalBuyPayments + downAmt + closingCosts - equityGained;
      const totalRent = v.rent * years * 12;
      const winner = netBuyCost < totalRent ? 'Buying' : 'Renting';
      return `5yr Rent Cost: $${totalRent.toLocaleString('en-US', {maximumFractionDigits: 0})}\n5yr Buy Net Cost: $${netBuyCost.toLocaleString('en-US', {maximumFractionDigits: 0})}\nBetter Choice: ${winner}`;
    }
  },
  // ── Finance: Auto ─────────────────────────────────────────────────────────
  "auto-lease": {
    category: "finance",
    title: "Auto Lease Calculator",
    description: "Calculate your monthly lease payment including money factor and residual value.",
    inputs: [
      { id: "msrp", label: "Vehicle MSRP ($)", type: "number", min: 5000, max: 500000, step: 500, default: 40000 },
      { id: "capCost", label: "Capitalized Cost (Negotiated Price $)", type: "number", min: 5000, max: 500000, step: 500, default: 37000 },
      { id: "residual", label: "Residual Value (%)", type: "number", min: 20, max: 80, step: 1, default: 55 },
      { id: "moneyFactor", label: "Money Factor (e.g. 0.00125)", type: "number", min: 0.0001, max: 0.005, step: 0.00005, default: 0.00125 },
      { id: "months", label: "Lease Term (Months)", type: "number", min: 24, max: 60, step: 12, default: 36 }
    ],
    calculate: (v) => {
      const residualAmt = v.msrp * (v.residual / 100);
      const depreciation = (v.capCost - residualAmt) / v.months;
      const financeCharge = (v.capCost + residualAmt) * v.moneyFactor;
      const monthly = depreciation + financeCharge;
      const apr = v.moneyFactor * 2400;
      return `Monthly Lease: $${monthly.toFixed(2)}\nEquiv. APR: ${apr.toFixed(2)}%\nResidual Value: $${residualAmt.toFixed(2)}`;
    }
  },
  "cash-back-vs-low-interest": {
    category: "finance",
    title: "Cash Back vs. Low Interest",
    description: "Decide whether a cash-back rebate or low-interest deal saves more money.",
    inputs: [
      { id: "price", label: "Vehicle Price ($)", type: "number", min: 5000, max: 500000, step: 500, default: 35000 },
      { id: "cashBack", label: "Cash-Back Rebate ($)", type: "number", min: 0, max: 20000, step: 250, default: 3000 },
      { id: "stdRate", label: "Standard Loan APR (%)", type: "number", min: 0.1, max: 25, step: 0.1, default: 6.9 },
      { id: "lowRate", label: "Special Low APR (%)", type: "number", min: 0, max: 10, step: 0.1, default: 1.9 },
      { id: "months", label: "Loan Term (Months)", type: "number", min: 24, max: 84, step: 12, default: 60 }
    ],
    calculate: (v) => {
      const n = v.months;
      const r1 = (v.stdRate / 100) / 12;
      const r2 = (v.lowRate / 100) / 12;
      const loanCashBack = v.price - v.cashBack;
      const pmtCashBack = r1 === 0 ? loanCashBack / n : (loanCashBack * r1 * Math.pow(1 + r1, n)) / (Math.pow(1 + r1, n) - 1);
      const pmtLowRate = r2 === 0 ? v.price / n : (v.price * r2 * Math.pow(1 + r2, n)) / (Math.pow(1 + r2, n) - 1);
      const totalCashBack = pmtCashBack * n;
      const totalLowRate = pmtLowRate * n;
      const winner = totalCashBack < totalLowRate ? 'Cash-Back' : 'Low Interest';
      return `Cash-Back Total: $${totalCashBack.toFixed(2)}\nLow Rate Total: $${totalLowRate.toFixed(2)}\nBetter Deal: ${winner}\nSavings: $${Math.abs(totalCashBack - totalLowRate).toFixed(2)}`;
    }
  },
  // ── Finance: Investment & Retirement ──────────────────────────────────────
  "interest": {
    category: "finance",
    title: "Interest Calculator",
    description: "Calculate simple or compound interest on a principal amount.",
    inputs: [
      { id: "principal", label: "Principal ($)", type: "number", min: 1, max: 10000000, step: 100, default: 10000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", min: 0.01, max: 50, step: 0.1, default: 5 },
      { id: "years", label: "Time (Years)", type: "number", min: 0.5, max: 50, step: 0.5, default: 5 },
      { id: "type", label: "Type (1=Simple, 2=Compound)", type: "number", min: 1, max: 2, step: 1, default: 2 }
    ],
    calculate: (v) => {
      const interest = v.type === 1
        ? v.principal * (v.rate / 100) * v.years
        : v.principal * (Math.pow(1 + v.rate / 100, v.years) - 1);
      const total = v.principal + interest;
      return `Interest Earned: $${interest.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nTotal Value: $${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "investment": {
    category: "finance",
    title: "Investment Calculator",
    description: "Project the future value of an investment with regular contributions.",
    inputs: [
      { id: "initial", label: "Initial Investment ($)", type: "number", min: 0, max: 10000000, step: 500, default: 10000 },
      { id: "monthly", label: "Monthly Contribution ($)", type: "number", min: 0, max: 100000, step: 100, default: 500 },
      { id: "rate", label: "Expected Annual Return (%)", type: "number", min: 0.1, max: 30, step: 0.1, default: 8 },
      { id: "years", label: "Investment Horizon (Years)", type: "number", min: 1, max: 50, step: 1, default: 20 }
    ],
    calculate: (v) => {
      const r = v.rate / 100 / 12;
      const n = v.years * 12;
      const fvInitial = v.initial * Math.pow(1 + r, n);
      const fvContrib = r === 0 ? v.monthly * n : v.monthly * (Math.pow(1 + r, n) - 1) / r;
      const total = fvInitial + fvContrib;
      const totalContributed = v.initial + v.monthly * n;
      const gains = total - totalContributed;
      return `Future Value: $${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nTotal Contributed: $${totalContributed.toLocaleString('en-US', {maximumFractionDigits: 0})}\nInvestment Gains: $${gains.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "retirement": {
    category: "finance",
    title: "Retirement Calculator",
    description: "Estimate how much you'll have at retirement with regular savings.",
    inputs: [
      { id: "currentAge", label: "Current Age", type: "number", min: 18, max: 80, step: 1, default: 30 },
      { id: "retireAge", label: "Retirement Age", type: "number", min: 50, max: 80, step: 1, default: 65 },
      { id: "saved", label: "Current Savings ($)", type: "number", min: 0, max: 5000000, step: 1000, default: 50000 },
      { id: "monthly", label: "Monthly Contribution ($)", type: "number", min: 0, max: 50000, step: 100, default: 800 },
      { id: "rate", label: "Annual Return (%)", type: "number", min: 0.1, max: 20, step: 0.1, default: 7 }
    ],
    calculate: (v) => {
      const years = Math.max(0, v.retireAge - v.currentAge);
      const r = v.rate / 100 / 12;
      const n = years * 12;
      const fvSaved = v.saved * Math.pow(1 + r, n);
      const fvContrib = r === 0 ? v.monthly * n : v.monthly * (Math.pow(1 + r, n) - 1) / r;
      const total = fvSaved + fvContrib;
      const monthly4pct = (total * 0.04) / 12;
      return `Retirement Nest Egg: $${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nMonthly Income (4% rule): $${monthly4pct.toFixed(2)}`;
    }
  },
  "401k": {
    category: "finance",
    title: "401K Calculator",
    description: "Project your 401(k) balance at retirement based on your contributions and employer match.",
    inputs: [
      { id: "current", label: "Current Balance ($)", type: "number", min: 0, max: 5000000, step: 1000, default: 20000 },
      { id: "salary", label: "Annual Salary ($)", type: "number", min: 10000, max: 1000000, step: 1000, default: 75000 },
      { id: "contribPercent", label: "Your Contribution (%)", type: "number", min: 0, max: 30, step: 1, default: 6 },
      { id: "matchPercent", label: "Employer Match (%)", type: "number", min: 0, max: 10, step: 0.5, default: 3 },
      { id: "rate", label: "Annual Return (%)", type: "number", min: 0.1, max: 20, step: 0.1, default: 7 },
      { id: "years", label: "Years to Grow", type: "number", min: 1, max: 50, step: 1, default: 30 }
    ],
    calculate: (v) => {
      const r = v.rate / 100 / 12;
      const n = v.years * 12;
      const annualContrib = v.salary * (v.contribPercent / 100);
      const annualMatch = v.salary * (v.matchPercent / 100);
      const monthlyAdd = (annualContrib + annualMatch) / 12;
      
      const fvCurrent = v.current * Math.pow(1 + r, n);
      const fvContrib = r === 0 ? monthlyAdd * n : monthlyAdd * (Math.pow(1 + r, n) - 1) / r;
      
      const total = fvCurrent + fvContrib;
      const yourContributions = v.current + (annualContrib * v.years);
      const employerMatch = annualMatch * v.years;
      const gains = total - yourContributions - employerMatch;
      
      return `Total Balance: $${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nYour Total Contributions: $${yourContributions.toLocaleString('en-US', {maximumFractionDigits: 0})}\nEmployer Match: $${employerMatch.toLocaleString('en-US', {maximumFractionDigits: 0})}\nInvestment Gains: $${gains.toLocaleString('en-US', {maximumFractionDigits: 0})}`;
    }
  },
  "pension": {
    category: "finance",
    title: "Pension Calculator",
    description: "Estimate your defined-benefit pension payout using years of service.",
    inputs: [
      { id: "salary", label: "Final Average Salary ($)", type: "number", min: 10000, max: 1000000, step: 1000, default: 75000 },
      { id: "years", label: "Years of Service", type: "number", min: 1, max: 50, step: 1, default: 25 },
      { id: "multiplier", label: "Benefit Multiplier (e.g. 2.0 for 2%)", type: "number", min: 0.5, max: 3.5, step: 0.1, default: 2.0 }
    ],
    calculate: (v) => {
      const annual = v.salary * (v.multiplier / 100) * v.years;
      const monthly = annual / 12;
      return `Annual Pension: $${annual.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nMonthly Pension: $${monthly.toFixed(2)}\nReplacement Rate: ${((annual / v.salary) * 100).toFixed(1)}%`;
    }
  },
  "social-security": {
    category: "finance",
    title: "Social Security Calculator",
    description: "Estimate your Social Security benefit based on earnings and filing age.",
    inputs: [
      { id: "aime", label: "Average Indexed Monthly Earnings ($)", type: "number", min: 0, max: 15000, step: 100, default: 5000 },
      { id: "claimAge", label: "Claiming Age", type: "number", min: 62, max: 70, step: 1, default: 67 }
    ],
    calculate: (v) => {
      // 2024 bend points: 90% of first $1,174, 32% of $1,174-$7,078, 15% above
      const aime = v.aime;
      let pia = 0;
      if (aime <= 1174) pia = aime * 0.90;
      else if (aime <= 7078) pia = 1174 * 0.90 + (aime - 1174) * 0.32;
      else pia = 1174 * 0.90 + (7078 - 1174) * 0.32 + (aime - 7078) * 0.15;
      // Age adjustment
      let adjusted = pia;
      if (v.claimAge < 67) adjusted = pia * (1 - 0.0667 * (67 - v.claimAge));
      else if (v.claimAge > 67) adjusted = pia * (1 + 0.08 * (v.claimAge - 67));
      return `PIA (at 67): $${pia.toFixed(2)}/mo\nBenefit at age ${v.claimAge}: $${adjusted.toFixed(2)}/mo\nAnnual Benefit: $${(adjusted * 12).toFixed(2)}`;
    }
  },
  "annuity": {
    category: "finance",
    title: "Annuity Calculator",
    description: "Calculate the future value of an annuity with regular payments.",
    inputs: [
      { id: "payment", label: "Regular Payment ($)", type: "number", min: 0, max: 1000000, step: 100, default: 1000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", min: 0.1, max: 20, step: 0.1, default: 5 },
      { id: "years", label: "Duration (Years)", type: "number", min: 1, max: 50, step: 1, default: 20 },
      { id: "type", label: "Type (1=Ordinary, 2=Annuity-Due)", type: "number", min: 1, max: 2, step: 1, default: 1 }
    ],
    calculate: (v) => {
      const r = v.rate / 100 / 12;
      const n = v.years * 12;
      let fv = r === 0 ? v.payment * n : v.payment * (Math.pow(1 + r, n) - 1) / r;
      if (v.type === 2) fv *= (1 + r); // annuity-due
      const totalPaid = v.payment * n;
      const interest = fv - totalPaid;
      return `Future Value: $${fv.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nTotal Paid: $${totalPaid.toLocaleString('en-US', {maximumFractionDigits: 0})}\nTotal Interest: $${interest.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "annuity-payout": {
    category: "finance",
    title: "Annuity Payout Calculator",
    description: "Calculate how long a lump sum will last with regular withdrawals.",
    inputs: [
      { id: "balance", label: "Starting Balance ($)", type: "number", min: 1000, max: 10000000, step: 10000, default: 500000 },
      { id: "withdrawal", label: "Monthly Withdrawal ($)", type: "number", min: 100, max: 100000, step: 100, default: 2500 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", min: 0, max: 20, step: 0.1, default: 4 }
    ],
    calculate: (v) => {
      const r = v.rate / 100 / 12;
      if (v.withdrawal <= 0) return "Withdrawal must be > 0";
      if (r === 0) {
        const months = v.balance / v.withdrawal;
        return `Lasts: ${Math.floor(months)} months (${(months / 12).toFixed(1)} years)\nTotal Withdrawn: $${(v.withdrawal * months).toFixed(2)}`;
      }
      if (v.withdrawal <= v.balance * r) return "Balance lasts forever (interest covers withdrawals)";
      const months = -Math.log(1 - (v.balance * r) / v.withdrawal) / Math.log(1 + r);
      return `Lasts: ${Math.ceil(months)} months (${(months / 12).toFixed(1)} years)\nLast Payment Age: funded to ${(months / 12).toFixed(1)} years`;
    }
  },
  "roth-ira": {
    category: "finance",
    title: "Roth IRA Calculator",
    description: "Project Roth IRA tax-free growth with annual contributions.",
    inputs: [
      { id: "current", label: "Current Balance ($)", type: "number", min: 0, max: 5000000, step: 1000, default: 15000 },
      { id: "annual", label: "Annual Contribution ($)", type: "number", min: 0, max: 7000, step: 500, default: 7000 },
      { id: "rate", label: "Expected Annual Return (%)", type: "number", min: 0.1, max: 20, step: 0.1, default: 7 },
      { id: "years", label: "Years Until Withdrawal", type: "number", min: 1, max: 50, step: 1, default: 30 }
    ],
    calculate: (v) => {
      const r = v.rate / 100;
      let balance = v.current;
      for (let i = 0; i < v.years; i++) {
        balance = (balance + v.annual) * (1 + r);
      }
      const totalContributed = v.current + v.annual * v.years;
      const taxFreeSavings = balance - totalContributed;
      return `Tax-Free Balance: $${balance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nTotal Contributed: $${totalContributed.toLocaleString('en-US', {maximumFractionDigits: 0})}\nTax-Free Gains: $${taxFreeSavings.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "ira": {
    category: "finance",
    title: "IRA Calculator",
    description: "Estimate Traditional IRA growth and after-tax withdrawal value.",
    inputs: [
      { id: "current", label: "Current Balance ($)", type: "number", min: 0, max: 5000000, step: 1000, default: 20000 },
      { id: "annual", label: "Annual Contribution ($)", type: "number", min: 0, max: 7000, step: 500, default: 7000 },
      { id: "rate", label: "Expected Annual Return (%)", type: "number", min: 0.1, max: 20, step: 0.1, default: 7 },
      { id: "years", label: "Years to Grow", type: "number", min: 1, max: 50, step: 1, default: 30 },
      { id: "taxRate", label: "Estimated Withdrawal Tax Rate (%)", type: "number", min: 0, max: 50, step: 1, default: 22 }
    ],
    calculate: (v) => {
      const r = v.rate / 100;
      let balance = v.current;
      for (let i = 0; i < v.years; i++) {
        balance = (balance + v.annual) * (1 + r);
      }
      const afterTax = balance * (1 - v.taxRate / 100);
      return `Pre-Tax Balance: $${balance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nAfter-Tax (at ${v.taxRate}%): $${afterTax.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "rmd": {
    category: "finance",
    title: "RMD Calculator",
    description: "Calculate your Required Minimum Distribution from a retirement account.",
    inputs: [
      { id: "balance", label: "Account Balance ($)", type: "number", min: 1000, max: 50000000, step: 10000, default: 500000 },
      { id: "age", label: "Your Age", type: "number", min: 73, max: 100, step: 1, default: 75 }
    ],
    calculate: (v) => {
      // IRS Uniform Lifetime Table (simplified key ages)
      const table: Record<number, number> = {73:26.5,74:25.5,75:24.6,76:23.7,77:22.9,78:22.0,79:21.1,80:20.2,81:19.4,82:18.5,83:17.7,84:16.8,85:16.0,86:15.2,87:14.4,88:13.7,89:12.9,90:12.2,91:11.5,92:10.8,93:10.1,94:9.5,95:8.9,96:8.4,97:7.8,98:7.3,99:6.8,100:6.4};
      const age = Math.min(100, Math.max(73, Math.round(v.age)));
      const factor = table[age] ?? 6.4;
      const rmd = v.balance / factor;
      const monthly = rmd / 12;
      return `Annual RMD: $${rmd.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nMonthly Withdrawal: $${monthly.toFixed(2)}\nLife Expectancy Factor: ${factor}`;
    }
  },
  // ── Finance: Tax ──────────────────────────────────────────────────────────
  "income-tax": {
    category: "finance",
    title: "Income Tax Calculator",
    description: "Estimate your 2024 US federal income tax liability.",
    inputs: [
      { id: "income", label: "Taxable Income ($)", type: "number", min: 0, max: 10000000, step: 1000, default: 75000 },
      { id: "filing", label: "Filing Status (1=Single, 2=Married Joint)", type: "number", min: 1, max: 2, step: 1, default: 1 }
    ],
    calculate: (v) => {
      // 2024 tax brackets
      const single = [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[Infinity,0.37]];
      const married = [[23200,0.10],[94300,0.12],[201050,0.22],[383900,0.24],[487450,0.32],[731200,0.35],[Infinity,0.37]];
      const brackets = v.filing === 2 ? married : single;
      let tax = 0, prev = 0, income = v.income;
      for (const [limit, rate] of brackets) {
        if (income <= 0) break;
        const taxable = Math.min(income, limit - prev);
        tax += taxable * rate;
        income -= taxable;
        prev = limit as number;
      }
      const effectiveRate = (tax / v.income) * 100;
      return `Federal Tax: $${tax.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nEffective Rate: ${effectiveRate.toFixed(2)}%\nAfter-Tax Income: $${(v.income - tax).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "take-home-paycheck": {
    category: "finance",
    title: "Take-Home Paycheck Calculator",
    description: "Estimate your net pay after federal taxes, Social Security, and Medicare.",
    inputs: [
      { id: "gross", label: "Gross Annual Salary ($)", type: "number", min: 0, max: 5000000, step: 1000, default: 75000 },
      { id: "stateTax", label: "State Income Tax Rate (%)", type: "number", min: 0, max: 15, step: 0.1, default: 5 },
      { id: "pretax401k", label: "401(k) Contribution (%)", type: "number", min: 0, max: 30, step: 1, default: 6 },
      { id: "healthPremium", label: "Monthly Health Premium ($)", type: "number", min: 0, max: 2000, step: 25, default: 200 }
    ],
    calculate: (v) => {
      const annual = v.gross;
      const k401 = annual * (v.pretax401k / 100);
      const healthAnnual = v.healthPremium * 12;
      const taxableIncome = annual - k401 - healthAnnual;
      // Federal tax (2024 single brackets simplified)
      const single = [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[Infinity,0.37]];
      let fedTax = 0, prev = 0, inc = taxableIncome;
      for (const [limit, rate] of single) {
        if (inc <= 0) break;
        const t = Math.min(inc, (limit as number) - prev);
        fedTax += t * rate;
        inc -= t; prev = limit as number;
      }
      const fica = Math.min(annual, 168600) * 0.062; // SS
      const medicare = annual * 0.0145;
      const stateTax = taxableIncome * (v.stateTax / 100);
      const netAnnual = annual - fedTax - fica - medicare - stateTax - k401 - healthAnnual;
      const biweekly = netAnnual / 26;
      return `Annual Take-Home: $${netAnnual.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nBi-Weekly Paycheck: $${biweekly.toFixed(2)}\nMonthly Net: $${(netAnnual / 12).toFixed(2)}`;
    }
  },
  "marriage-tax": {
    category: "finance",
    title: "Marriage Tax Calculator",
    description: "See if marriage results in a tax bonus or penalty for a couple.",
    inputs: [
      { id: "income1", label: "Your Annual Income ($)", type: "number", min: 0, max: 2000000, step: 1000, default: 70000 },
      { id: "income2", label: "Spouse Annual Income ($)", type: "number", min: 0, max: 2000000, step: 1000, default: 55000 }
    ],
    calculate: (v) => {
      const calcTax = (income: number, brackets: [number, number][]) => {
        let tax = 0, prev = 0, inc = income;
        for (const [limit, rate] of brackets) {
          if (inc <= 0) break;
          const t = Math.min(inc, limit - prev);
          tax += t * rate; inc -= t; prev = limit;
        }
        return tax;
      };
      const single: [number,number][] = [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[Infinity,0.37]];
      const married: [number,number][] = [[23200,0.10],[94300,0.12],[201050,0.22],[383900,0.24],[487450,0.32],[731200,0.35],[Infinity,0.37]];
      const singleTax = calcTax(v.income1, single) + calcTax(v.income2, single);
      const marriedTax = calcTax(v.income1 + v.income2, married);
      const diff = marriedTax - singleTax;
      const label = diff > 0 ? `Marriage Penalty: $${diff.toFixed(2)}` : `Marriage Bonus: $${Math.abs(diff).toFixed(2)}`;
      return `Single Filing Total: $${singleTax.toFixed(2)}\nMarried Filing Total: $${marriedTax.toFixed(2)}\n${label}`;
    }
  },
  "estate-tax": {
    category: "finance",
    title: "Estate Tax Calculator",
    description: "Estimate federal estate tax liability using 2024 exemption thresholds.",
    inputs: [
      { id: "estateValue", label: "Gross Estate Value ($)", type: "number", min: 0, max: 100000000, step: 100000, default: 15000000 },
      { id: "debts", label: "Debts & Deductions ($)", type: "number", min: 0, max: 50000000, step: 100000, default: 500000 },
      { id: "gifts", label: "Prior Taxable Gifts ($)", type: "number", min: 0, max: 50000000, step: 100000, default: 0 }
    ],
    calculate: (v) => {
      const exemption = 13610000; // 2024 federal exemption
      const taxableEstate = Math.max(0, v.estateValue - v.debts + v.gifts - exemption);
      if (taxableEstate <= 0) return `No Estate Tax Due\nExemption: $${exemption.toLocaleString()}\nTaxable Estate: $0`;
      // Estate tax is flat 40% above exemption
      const tax = taxableEstate * 0.40;
      const effectiveRate = (tax / v.estateValue) * 100;
      return `Taxable Estate: $${taxableEstate.toLocaleString('en-US', {maximumFractionDigits: 0})}\nEstate Tax (40%): $${tax.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nEffective Rate: ${effectiveRate.toFixed(2)}%`;
    }
  },
  // ── Finance: Currency ─────────────────────────────────────────────────────
  "currency": {
    category: "finance",
    title: "Currency Calculator",
    description: "Convert between major currencies using live or approximate exchange rates.",
    inputs: [
      { id: "amount", label: "Amount", type: "number", default: 1 },
      { 
        id: "from", 
        label: "From Currency", 
        type: "select", 
        default: "USD",
        options: [
          { label: "USD - United States Dollar", value: "USD" },
          { label: "EUR - Euro", value: "EUR" },
          { label: "GBP - British Pound", value: "GBP" },
          { label: "INR - Indian Rupee", value: "INR" },
          { label: "JPY - Japanese Yen", value: "JPY" },
          { label: "CAD - Canadian Dollar", value: "CAD" },
          { label: "AUD - Australian Dollar", value: "AUD" },
          { label: "CHF - Swiss Franc", value: "CHF" },
          { label: "CNY - Chinese Yuan", value: "CNY" },
          { label: "AED - UAE Dirham", value: "AED" },
          { label: "SAR - Saudi Riyal", value: "SAR" },
          { label: "SGD - Singapore Dollar", value: "SGD" },
          { label: "NZD - New Zealand Dollar", value: "NZD" },
          { label: "HKD - Hong Kong Dollar", value: "HKD" },
          { label: "KRW - South Korean Won", value: "KRW" },
          { label: "BRL - Brazilian Real", value: "BRL" },
          { label: "RUB - Russian Ruble", value: "RUB" },
          { label: "MXN - Mexican Peso", value: "MXN" },
          { label: "SEK - Swedish Krona", value: "SEK" },
          { label: "NOK - Norwegian Krone", value: "NOK" },
          { label: "TRY - Turkish Lira", value: "TRY" },
          { label: "IDR - Indonesian Rupiah", value: "IDR" },
          { label: "THB - Thai Baht", value: "THB" },
          { label: "MYR - Malaysian Ringgit", value: "MYR" },
          { label: "PHP - Philippine Peso", value: "PHP" },
          { label: "EGP - Egyptian Pound", value: "EGP" },
          { label: "PKR - Pakistani Rupee", value: "PKR" },
          { label: "BDT - Bangladeshi Taka", value: "BDT" },
          { label: "NGN - Nigerian Naira", value: "NGN" },
          { label: "KES - Kenyan Shilling", value: "KES" },
          { label: "CLP - Chilean Peso", value: "CLP" },
          { label: "COP - Colombian Peso", value: "COP" },
          { label: "PEN - Peruvian Sol", value: "PEN" },
          { label: "ARS - Argentine Peso", value: "ARS" },
          { label: "VND - Vietnamese Dong", value: "VND" },
          { label: "IQD - Iraqi Dinar", value: "IQD" },
          { label: "QAR - Qatari Riyal", value: "QAR" },
          { label: "KWD - Kuwaiti Dinar", value: "KWD" },
          { label: "BHD - Bahraini Dinar", value: "BHD" },
          { label: "OMR - Omani Rial", value: "OMR" },
          { label: "ZAR - South African Rand", value: "ZAR" }
        ]
      },
      { 
        id: "to", 
        label: "To Currency", 
        type: "select", 
        default: "INR",
        options: [
          { label: "USD - United States Dollar", value: "USD" },
          { label: "EUR - Euro", value: "EUR" },
          { label: "GBP - British Pound", value: "GBP" },
          { label: "INR - Indian Rupee", value: "INR" },
          { label: "JPY - Japanese Yen", value: "JPY" },
          { label: "CAD - Canadian Dollar", value: "CAD" },
          { label: "AUD - Australian Dollar", value: "AUD" },
          { label: "CHF - Swiss Franc", value: "CHF" },
          { label: "CNY - Chinese Yuan", value: "CNY" },
          { label: "AED - UAE Dirham", value: "AED" },
          { label: "SAR - Saudi Riyal", value: "SAR" },
          { label: "SGD - Singapore Dollar", value: "SGD" },
          { label: "NZD - New Zealand Dollar", value: "NZD" },
          { label: "HKD - Hong Kong Dollar", value: "HKD" },
          { label: "KRW - South Korean Won", value: "KRW" },
          { label: "BRL - Brazilian Real", value: "BRL" },
          { label: "RUB - Russian Ruble", value: "RUB" },
          { label: "MXN - Mexican Peso", value: "MXN" },
          { label: "SEK - Swedish Krona", value: "SEK" },
          { label: "NOK - Norwegian Krone", value: "NOK" },
          { label: "TRY - Turkish Lira", value: "TRY" },
          { label: "IDR - Indonesian Rupiah", value: "IDR" },
          { label: "THB - Thai Baht", value: "THB" },
          { label: "MYR - Malaysian Ringgit", value: "MYR" },
          { label: "PHP - Philippine Peso", value: "PHP" },
          { label: "EGP - Egyptian Pound", value: "EGP" },
          { label: "PKR - Pakistani Rupee", value: "PKR" },
          { label: "BDT - Bangladeshi Taka", value: "BDT" },
          { label: "NGN - Nigerian Naira", value: "NGN" },
          { label: "KES - Kenyan Shilling", value: "KES" },
          { label: "CLP - Chilean Peso", value: "CLP" },
          { label: "COP - Colombian Peso", value: "COP" },
          { label: "PEN - Peruvian Sol", value: "PEN" },
          { label: "ARS - Argentine Peso", value: "ARS" },
          { label: "VND - Vietnamese Dong", value: "VND" },
          { label: "IQD - Iraqi Dinar", value: "IQD" },
          { label: "QAR - Qatari Riyal", value: "QAR" },
          { label: "KWD - Kuwaiti Dinar", value: "KWD" },
          { label: "BHD - Bahraini Dinar", value: "BHD" },
          { label: "OMR - Omani Rial", value: "OMR" },
          { label: "ZAR - South African Rand", value: "ZAR" }
        ]
      }
    ],
    calculate: (values) => {
      return `Calculating live rate...`;
    }
  },
  // ── Math: Stats stubs → real logic ────────────────────────────────────────
  "number-sequence": {
    category: "math",
    title: "Number Sequence Calculator",
    description: "Identify arithmetic or geometric sequences and find the nth term.",
    inputs: [
      { id: "first", label: "First Term (a₁)", type: "number", min: -10000, max: 10000, step: 1, default: 2 },
      { id: "diff", label: "Common Difference / Ratio (d or r)", type: "number", min: -100, max: 100, step: 0.5, default: 3 },
      { id: "n", label: "Find Term Number (n)", type: "number", min: 1, max: 100, step: 1, default: 10 },
      { id: "type", label: "Type (1=Arithmetic, 2=Geometric)", type: "number", min: 1, max: 2, step: 1, default: 1 }
    ],
    calculate: (v) => {
      const n = Math.round(v.n);
      if (v.type === 1) {
        const nthTerm = v.first + (n - 1) * v.diff;
        const sum = (n / 2) * (2 * v.first + (n - 1) * v.diff);
        const seq = Array.from({length: Math.min(5, n)}, (_, i) => v.first + i * v.diff).join(', ');
        return `Sequence: ${seq}...\n${n}th Term: ${nthTerm}\nSum of ${n} terms: ${sum}`;
      } else {
        const nthTerm = v.first * Math.pow(v.diff, n - 1);
        const sum = v.diff === 1 ? v.first * n : v.first * (Math.pow(v.diff, n) - 1) / (v.diff - 1);
        const seq = Array.from({length: Math.min(5, n)}, (_, i) => (v.first * Math.pow(v.diff, i)).toFixed(2)).join(', ');
        return `Sequence: ${seq}...\n${n}th Term: ${nthTerm.toFixed(4)}\nSum of ${n} terms: ${sum.toFixed(4)}`;
      }
    }
  },
  "sample-size": {
    category: "math",
    title: "Sample Size Calculator",
    description: "Determine the sample size needed for a statistically valid survey.",
    inputs: [
      { id: "confidence", label: "Confidence Level (90=90%, 95=95%, 99=99%)", type: "number", min: 90, max: 99, step: 1, default: 95 },
      { id: "margin", label: "Margin of Error (%)", type: "number", min: 0.5, max: 20, step: 0.5, default: 5 },
      { id: "population", label: "Population Size (0=infinite)", type: "number", min: 0, max: 10000000, step: 1000, default: 0 },
      { id: "proportion", label: "Expected Proportion (%)", type: "number", min: 1, max: 99, step: 1, default: 50 }
    ],
    calculate: (v) => {
      const zMap: Record<number, number> = {90: 1.645, 95: 1.96, 99: 2.576};
      const zValues = [90, 91, 92, 93, 94, 95, 96, 97, 98, 99];
      const z = zMap[zValues.reduce((a, b) => Math.abs(b - v.confidence) < Math.abs(a - v.confidence) ? b : a)] ?? 1.96;
      const p = v.proportion / 100;
      const e = v.margin / 100;
      let n = Math.ceil((z * z * p * (1 - p)) / (e * e));
      if (v.population > 0) {
        n = Math.ceil(n / (1 + (n - 1) / v.population));
      }
      return `Required Sample Size: ${n.toLocaleString()}\nZ-Score: ${z}\nPopulation: ${v.population > 0 ? v.population.toLocaleString() : 'Infinite'}`;
    }
  },
  "probability": {
    category: "math",
    title: "Probability Calculator",
    description: "Calculate basic probability, union, intersection, and complement.",
    inputs: [
      { id: "favorable", label: "Favorable Outcomes", type: "number", min: 0, max: 10000, step: 1, default: 3 },
      { id: "total", label: "Total Possible Outcomes", type: "number", min: 1, max: 10000, step: 1, default: 6 },
      { id: "pb", label: "P(B) — Second Event (%)", type: "number", min: 0, max: 100, step: 1, default: 40 }
    ],
    calculate: (v) => {
      if (v.total <= 0) return "Total outcomes must be > 0";
      if (v.favorable > v.total) return "Favorable cannot exceed total outcomes";
      const pa = v.favorable / v.total;
      const pb = v.pb / 100;
      const union = pa + pb - pa * pb; // assumes independence
      const intersection = pa * pb;
      const complement = 1 - pa;
      return `P(A) = ${pa.toFixed(4)} (${(pa * 100).toFixed(2)}%)\nP(A∪B) = ${union.toFixed(4)}\nP(A∩B) = ${intersection.toFixed(4)}\nP(A') = ${complement.toFixed(4)}`;
    }
  },
  "statistics": {
    category: "math",
    title: "Statistics Calculator",
    description: "Calculate descriptive statistics from up to 6 data values.",
    inputs: [
      { id: "v1", label: "Value 1", type: "number", default: 4 },
      { id: "v2", label: "Value 2", type: "number", default: 7 },
      { id: "v3", label: "Value 3", type: "number", default: 13 },
      { id: "v4", label: "Value 4", type: "number", default: 2 },
      { id: "v5", label: "Value 5", type: "number", default: 9 },
      { id: "v6", label: "Value 6", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const data = [v.v1, v.v2, v.v3, v.v4, v.v5, v.v6].filter(x => !isNaN(x)).sort((a, b) => a - b);
      const n = data.length;
      const mean = data.reduce((a, b) => a + b, 0) / n;
      const variance = data.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / n;
      const stdDev = Math.sqrt(variance);
      const range = data[n-1] - data[0];
      return `Mean: ${mean.toFixed(4)}\nStd Dev: ${stdDev.toFixed(4)}\nVariance: ${variance.toFixed(4)}\nRange: ${range}\nMin: ${data[0]}  Max: ${data[n-1]}`;
    }
  },
  "mean-median-mode": {
    category: "math",
    title: "Mean / Median / Mode / Range",
    description: "Find the mean, median, mode, and range for a dataset of up to 8 values.",
    inputs: [
      { id: "v1", label: "Value 1", type: "number", default: 5 },
      { id: "v2", label: "Value 2", type: "number", default: 3 },
      { id: "v3", label: "Value 3", type: "number", default: 8 },
      { id: "v4", label: "Value 4", type: "number", default: 3 },
      { id: "v5", label: "Value 5", type: "number", default: 7 },
      { id: "v6", label: "Value 6", type: "number", default: 3 },
      { id: "v7", label: "Value 7", type: "number", default: 9 },
      { id: "v8", label: "Value 8", type: "number", default: 2 }
    ],
    calculate: (v) => {
      const data = [v.v1,v.v2,v.v3,v.v4,v.v5,v.v6,v.v7,v.v8].filter(x => !isNaN(x)).sort((a,b) => a-b);
      const n = data.length;
      const mean = data.reduce((a,b) => a+b, 0) / n;
      const mid = n / 2;
      const median = n % 2 === 0 ? (data[mid-1] + data[mid]) / 2 : data[Math.floor(mid)];
      const freq: Record<number, number> = {};
      data.forEach(x => freq[x] = (freq[x] || 0) + 1);
      const maxFreq = Math.max(...Object.values(freq));
      const modes = Object.keys(freq).filter(k => freq[+k] === maxFreq).map(Number);
      const modeStr = maxFreq === 1 ? 'No mode' : modes.join(', ');
      return `Mean: ${mean.toFixed(4)}\nMedian: ${median}\nMode: ${modeStr}\nRange: ${data[n-1] - data[0]}`;
    }
  },
  "permutation-combination": {
    category: "math",
    title: "Permutation and Combination",
    description: "Calculate permutations P(n,r) and combinations C(n,r).",
    inputs: [
      { id: "n", label: "Total Items (n)", type: "number", min: 0, max: 20, step: 1, default: 10 },
      { id: "r", label: "Items Chosen (r)", type: "number", min: 0, max: 20, step: 1, default: 3 }
    ],
    calculate: (v) => {
      const n = Math.round(v.n), r = Math.round(v.r);
      if (r > n) return "r cannot be greater than n";
      if (n < 0 || r < 0) return "n and r must be non-negative";
      const factorial = (x: number): number => x <= 1 ? 1 : x * factorial(x - 1);
      const nFact = factorial(n);
      const rFact = factorial(r);
      const nrFact = factorial(n - r);
      const permutation = nFact / nrFact;
      const combination = nFact / (rFact * nrFact);
      return `P(${n},${r}) = ${permutation.toLocaleString()}\nC(${n},${r}) = ${combination.toLocaleString()}\n${combination.toLocaleString()} unique groups`;
    }
  },
  "z-score": {
    category: "math",
    title: "Z-Score Calculator",
    description: "Calculate the z-score and find the corresponding percentile.",
    inputs: [
      { id: "value", label: "Data Point (x)", type: "number", min: -1000, max: 1000, step: 0.1, default: 75 },
      { id: "mean", label: "Mean (μ)", type: "number", min: -1000, max: 1000, step: 0.1, default: 70 },
      { id: "stddev", label: "Standard Deviation (σ)", type: "number", min: 0.01, max: 500, step: 0.1, default: 10 }
    ],
    calculate: (v) => {
      if (v.stddev <= 0) return "Standard deviation must be > 0";
      const z = (v.value - v.mean) / v.stddev;
      // Approximation for cumulative normal distribution
      const erf = (x: number) => {
        const t = 1 / (1 + 0.3275911 * Math.abs(x));
        const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
        return (1 - poly * Math.exp(-x * x)) * Math.sign(x);
      };
      const percentile = ((1 + erf(z / Math.sqrt(2))) / 2) * 100;
      return `Z-Score: ${z.toFixed(4)}\nPercentile: ${percentile.toFixed(2)}%\n${percentile.toFixed(1)}% of data falls below ${v.value}`;
    }
  },
  "confidence-interval": {
    category: "math",
    title: "Confidence Interval Calculator",
    description: "Compute a confidence interval for a population mean.",
    inputs: [
      { id: "mean", label: "Sample Mean (x̄)", type: "number", min: -100000, max: 100000, step: 0.1, default: 50 },
      { id: "stddev", label: "Standard Deviation (σ)", type: "number", min: 0.01, max: 10000, step: 0.1, default: 10 },
      { id: "n", label: "Sample Size (n)", type: "number", min: 2, max: 100000, step: 1, default: 30 },
      { id: "conf", label: "Confidence Level (90, 95, or 99)", type: "number", min: 90, max: 99, step: 1, default: 95 }
    ],
    calculate: (v) => {
      const zMap: Record<number, number> = {90: 1.645, 95: 1.96, 99: 2.576};
      const confLevels = [90,91,92,93,94,95,96,97,98,99];
      const closest = confLevels.reduce((a, b) => Math.abs(b - v.conf) < Math.abs(a - v.conf) ? b : a);
      const z = zMap[closest] ?? 1.96;
      const se = v.stddev / Math.sqrt(v.n);
      const margin = z * se;
      const lower = v.mean - margin;
      const upper = v.mean + margin;
      return `${closest}% CI: [${lower.toFixed(4)}, ${upper.toFixed(4)}]\nMargin of Error: ±${margin.toFixed(4)}\nStandard Error: ${se.toFixed(4)}`;
    }
  },
  "standard-deviation": {
    category: "math",
    title: "Standard Deviation Calculator",
    description: "Compute population and sample standard deviation for a dataset.",
    inputs: [
      { id: "v1", label: "Value 1", type: "number", default: 10 },
      { id: "v2", label: "Value 2", type: "number", default: 20 },
      { id: "v3", label: "Value 3", type: "number", default: 30 },
      { id: "v4", label: "Value 4", type: "number", default: 40 },
      { id: "v5", label: "Value 5", type: "number", default: 50 },
      { id: "v6", label: "Value 6 (optional)", type: "number", default: 60 }
    ],
    calculate: (v) => {
      const data = [v.v1,v.v2,v.v3,v.v4,v.v5,v.v6].filter(x => !isNaN(x) && x !== undefined);
      const n = data.length;
      if (n < 2) return "Enter at least 2 values";
      const mean = data.reduce((a,b) => a+b, 0) / n;
      const sumSq = data.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0);
      const popStdDev = Math.sqrt(sumSq / n);
      const sampStdDev = Math.sqrt(sumSq / (n - 1));
      return `Population σ: ${popStdDev.toFixed(4)}\nSample s: ${sampStdDev.toFixed(4)}\nMean: ${mean.toFixed(4)}\nVariance (pop): ${(sumSq/n).toFixed(4)}`;
    }
  },
  // ── Math: Geometry stubs ──────────────────────────────────────────────────
  "triangle": {
    category: "math",
    title: "Triangle Calculator",
    description: "Solve a triangle given two sides and the included angle.",
    inputs: [
      { id: "a", label: "Side a", type: "number", min: 0.01, max: 10000, step: 0.1, default: 5 },
      { id: "b", label: "Side b", type: "number", min: 0.01, max: 10000, step: 0.1, default: 7 },
      { id: "angleDeg", label: "Included Angle C (°)", type: "number", min: 1, max: 179, step: 1, default: 60 }
    ],
    calculate: (v) => {
      const C = v.angleDeg * (Math.PI / 180);
      const c = Math.sqrt(v.a * v.a + v.b * v.b - 2 * v.a * v.b * Math.cos(C));
      const area = 0.5 * v.a * v.b * Math.sin(C);
      const perimeter = v.a + v.b + c;
      const A = Math.asin((v.a * Math.sin(C)) / c) * (180 / Math.PI);
      const B = 180 - v.angleDeg - A;
      return `Side c: ${c.toFixed(4)}\nArea: ${area.toFixed(4)}\nPerimeter: ${perimeter.toFixed(4)}\nAngle A: ${A.toFixed(2)}°  B: ${B.toFixed(2)}°`;
    }
  },
  "slope": {
    category: "math",
    title: "Slope Calculator",
    description: "Find the slope, distance, and midpoint between two coordinate points.",
    inputs: [
      { id: "x1", label: "Point 1: x₁", type: "number", min: -1000, max: 1000, step: 0.5, default: 1 },
      { id: "y1", label: "Point 1: y₁", type: "number", min: -1000, max: 1000, step: 0.5, default: 2 },
      { id: "x2", label: "Point 2: x₂", type: "number", min: -1000, max: 1000, step: 0.5, default: 4 },
      { id: "y2", label: "Point 2: y₂", type: "number", min: -1000, max: 1000, step: 0.5, default: 8 }
    ],
    calculate: (v) => {
      const dx = v.x2 - v.x1, dy = v.y2 - v.y1;
      if (dx === 0) return `Slope: Undefined (vertical line)\nDistance: ${Math.abs(dy).toFixed(4)}\nMidpoint: (${v.x1}, ${((v.y1+v.y2)/2).toFixed(2)})`;
      const m = dy / dx;
      const b = v.y1 - m * v.x1;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const midX = (v.x1 + v.x2) / 2, midY = (v.y1 + v.y2) / 2;
      return `Slope (m): ${m.toFixed(4)}\nY-Intercept (b): ${b.toFixed(4)}\nEquation: y = ${m.toFixed(2)}x + ${b.toFixed(2)}\nDistance: ${dist.toFixed(4)}\nMidpoint: (${midX.toFixed(2)}, ${midY.toFixed(2)})`;
    }
  },
  "distance": {
    category: "math",
    title: "Distance Calculator",
    description: "Calculate the straight-line distance between two 2D points.",
    inputs: [
      { id: "x1", label: "Point 1: x₁", type: "number", min: -10000, max: 10000, step: 0.1, default: 0 },
      { id: "y1", label: "Point 1: y₁", type: "number", min: -10000, max: 10000, step: 0.1, default: 0 },
      { id: "x2", label: "Point 2: x₂", type: "number", min: -10000, max: 10000, step: 0.1, default: 3 },
      { id: "y2", label: "Point 2: y₂", type: "number", min: -10000, max: 10000, step: 0.1, default: 4 }
    ],
    calculate: (v) => {
      const dx = v.x2 - v.x1, dy = v.y2 - v.y1;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      return `Distance: ${dist.toFixed(6)}\nΔx: ${dx}  Δy: ${dy}\nAngle: ${angle.toFixed(2)}°`;
    }
  },
  // ── Health: stubs → real logic ────────────────────────────────────────────
  "body-fat": {
    category: "health",
    title: "Body Fat Calculator",
    description: "Estimate body fat percentage using the U.S. Navy circumference method.",
    inputs: [
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", min: 1, max: 2, step: 1, default: 1 },
      { id: "height", label: "Height (cm)", type: "number", min: 100, max: 250, step: 1, default: 178 },
      { id: "waist", label: "Waist Circumference (cm)", type: "number", min: 40, max: 200, step: 0.5, default: 85 },
      { id: "neck", label: "Neck Circumference (cm)", type: "number", min: 20, max: 80, step: 0.5, default: 37 },
      { id: "hip", label: "Hip Circumference (cm, females only)", type: "number", min: 50, max: 200, step: 0.5, default: 95 }
    ],
    calculate: (v) => {
      let bf: number;
      if (v.gender === 1) {
        bf = 495 / (1.0324 - 0.19077 * Math.log10(v.waist - v.neck) + 0.15456 * Math.log10(v.height)) - 450;
      } else {
        bf = 495 / (1.29579 - 0.35004 * Math.log10(v.waist + v.hip - v.neck) + 0.22100 * Math.log10(v.height)) - 450;
      }
      bf = Math.max(3, Math.min(60, bf));
      let category = "Obese";
      if (v.gender === 1) {
        if (bf < 6) category = "Essential Fat";
        else if (bf < 14) category = "Athlete";
        else if (bf < 18) category = "Fitness";
        else if (bf < 25) category = "Average";
      } else {
        if (bf < 14) category = "Essential Fat";
        else if (bf < 21) category = "Athlete";
        else if (bf < 25) category = "Fitness";
        else if (bf < 32) category = "Average";
      }
      const lbm = v.height > 0 ? "N/A" : "N/A"; // would need weight
      return `Body Fat: ${bf.toFixed(1)}%\nCategory: ${category}\nMethod: US Navy`;
    }
  },
  "lean-body-mass": {
    category: "health",
    title: "Lean Body Mass Calculator",
    description: "Calculate lean body mass using the Boer formula.",
    inputs: [
      { id: "weight", label: "Total Weight (kg)", type: "number", min: 20, max: 300, step: 0.5, default: 80 },
      { id: "height", label: "Height (cm)", type: "number", min: 100, max: 250, step: 1, default: 178 },
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", min: 1, max: 2, step: 1, default: 1 }
    ],
    calculate: (v) => {
      const h = v.height / 100;
      let lbm: number;
      if (v.gender === 1) {
        lbm = (0.407 * v.weight) + (0.267 * v.height) - 19.2;
      } else {
        lbm = (0.252 * v.weight) + (0.473 * v.height) - 48.3;
      }
      const fat = v.weight - lbm;
      const bfPct = (fat / v.weight) * 100;
      return `Lean Body Mass: ${lbm.toFixed(1)} kg (${(lbm * 2.205).toFixed(1)} lbs)\nFat Mass: ${fat.toFixed(1)} kg\nBody Fat: ${bfPct.toFixed(1)}%`;
    }
  },
  "healthy-weight": {
    category: "health",
    title: "Healthy Weight Calculator",
    description: "Find the healthy weight range for your height based on BMI 18.5–24.9.",
    inputs: [
      { id: "height", label: "Height (cm)", type: "number", min: 100, max: 250, step: 1, default: 175 }
    ],
    calculate: (v) => {
      const h = v.height / 100;
      const minWeight = 18.5 * h * h;
      const maxWeight = 24.9 * h * h;
      return `Healthy Weight Range:\n${minWeight.toFixed(1)} kg – ${maxWeight.toFixed(1)} kg\n(${(minWeight * 2.205).toFixed(1)} lbs – ${(maxWeight * 2.205).toFixed(1)} lbs)\nBased on BMI 18.5–24.9`;
    }
  },
  "army-body-fat": {
    category: "health",
    title: "Army Body Fat Calculator",
    description: "Check body fat against US Army standards using circumference measurements.",
    inputs: [
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", min: 1, max: 2, step: 1, default: 1 },
      { id: "age", label: "Age (Years)", type: "number", min: 17, max: 65, step: 1, default: 25 },
      { id: "height", label: "Height (cm)", type: "number", min: 140, max: 220, step: 1, default: 178 },
      { id: "waist", label: "Waist (cm)", type: "number", min: 40, max: 200, step: 0.5, default: 82 },
      { id: "neck", label: "Neck (cm)", type: "number", min: 20, max: 80, step: 0.5, default: 36 },
      { id: "hip", label: "Hip (cm, females only)", type: "number", min: 50, max: 200, step: 0.5, default: 90 }
    ],
    calculate: (v) => {
      let bf: number;
      if (v.gender === 1) {
        bf = 86.010 * Math.log10(v.waist - v.neck) - 70.041 * Math.log10(v.height) + 36.76;
      } else {
        bf = 163.205 * Math.log10(v.waist + v.hip - v.neck) - 97.684 * Math.log10(v.height) - 78.387;
      }
      bf = Math.max(0, bf);
      // Army standards by age/gender
      let limit: number;
      if (v.gender === 1) {
        limit = v.age < 21 ? 20 : v.age < 28 ? 22 : v.age < 40 ? 24 : 26;
      } else {
        limit = v.age < 21 ? 28 : v.age < 28 ? 30 : v.age < 40 ? 32 : 34;
      }
      const pass = bf <= limit ? "✓ PASS" : "✗ FAIL";
      return `Body Fat: ${bf.toFixed(1)}%\nArmy Limit (age ${v.age}): ${limit}%\nStatus: ${pass}`;
    }
  },
  // ── Other: stubs → real logic ─────────────────────────────────────────────
  "date": {
    category: "other",
    title: "Date Calculator",
    description: "Calculate the number of days between two dates.",
    inputs: [
      { id: "year1", label: "Start Year", type: "number", min: 1900, max: 2100, step: 1, default: 2024 },
      { id: "month1", label: "Start Month (1-12)", type: "number", min: 1, max: 12, step: 1, default: 1 },
      { id: "day1", label: "Start Day", type: "number", min: 1, max: 31, step: 1, default: 1 },
      { id: "year2", label: "End Year", type: "number", min: 1900, max: 2100, step: 1, default: new Date().getFullYear() },
      { id: "month2", label: "End Month (1-12)", type: "number", min: 1, max: 12, step: 1, default: new Date().getMonth() + 1 },
      { id: "day2", label: "End Day", type: "number", min: 1, max: 31, step: 1, default: new Date().getDate() }
    ],
    calculate: (v) => {
      const d1 = new Date(v.year1, v.month1 - 1, v.day1);
      const d2 = new Date(v.year2, v.month2 - 1, v.day2);
      const msPerDay = 1000 * 60 * 60 * 24;
      const diffMs = d2.getTime() - d1.getTime();
      const days = Math.round(diffMs / msPerDay);
      const absDays = Math.abs(days);
      const weeks = Math.floor(absDays / 7);
      const remDays = absDays % 7;
      const months = Math.floor(absDays / 30.44);
      const label = days >= 0 ? "ahead" : "ago";
      return `${Math.abs(days).toLocaleString()} days ${label}\n${weeks} weeks, ${remDays} days\n≈ ${months} months`;
    }
  },
  "concrete": {
    category: "other",
    title: "Concrete / Construction Calculator",
    description: "Calculate concrete volume needed for a slab, footing, or column.",
    inputs: [
      { id: "length", label: "Length (feet)", type: "number", min: 0.1, max: 1000, step: 0.5, default: 20 },
      { id: "width", label: "Width (feet)", type: "number", min: 0.1, max: 1000, step: 0.5, default: 10 },
      { id: "thickness", label: "Thickness (inches)", type: "number", min: 1, max: 36, step: 0.5, default: 4 },
      { id: "waste", label: "Waste Factor (%)", type: "number", min: 0, max: 25, step: 1, default: 10 }
    ],
    calculate: (v) => {
      const volumeCuFt = v.length * v.width * (v.thickness / 12);
      const volumeCuYd = volumeCuFt / 27;
      const withWaste = volumeCuYd * (1 + v.waste / 100);
      const bags60lb = Math.ceil(withWaste * 27 / 0.45); // ~0.45 cu ft per 60lb bag
      const bags80lb = Math.ceil(withWaste * 27 / 0.60); // ~0.60 cu ft per 80lb bag
      return `Volume: ${volumeCuYd.toFixed(2)} cu yd\nWith ${v.waste}% Waste: ${withWaste.toFixed(2)} cu yd\n60-lb bags needed: ${bags60lb}\n80-lb bags needed: ${bags80lb}`;
    }
  },
  "rent": {
    category: "finance",
    title: "Rent Calculator",
    inputs: [
      { id: "income", label: "Monthly Income ($)", type: "number", default: 5000 },
      { id: "rule", label: "Percentage Rule (%)", type: "number", default: 30 }
    ],
    calculate: (values) => {
      const maxRent = (values.income * values.rule) / 100;
      return `Max Recommended Rent: $${maxRent.toFixed(2)} / month`;
    }
  },
  "dti": {
    category: "finance",
    title: "Debt-to-Income (DTI) Ratio",
    inputs: [
      { id: "debt", label: "Monthly Debt Payments ($)", type: "number", default: 1500 },
      { id: "income", label: "Gross Monthly Income ($)", type: "number", default: 5000 }
    ],
    calculate: (values) => {
      if (values.income <= 0) return "Income must be > 0";
      const dti = (values.debt / values.income) * 100;
      let status = "High Risk";
      if (dti <= 36) status = "Healthy";
      else if (dti <= 43) status = "Acceptable";
      return `Debt-to-Income Ratio: ${dti.toFixed(2)}% (${status})`;
    }
  },
  "real-estate": {
    category: "finance",
    title: "Real Estate Calculator",
    inputs: [
      { id: "price", label: "Property Price ($)", type: "number", default: 500000 },
      { id: "rent", label: "Monthly Rent ($)", type: "number", default: 3000 }
    ],
    calculate: (values) => {
      const annualRent = values.rent * 12;
      if (values.price <= 0) return "Price must be > 0";
      const grossYield = (annualRent / values.price) * 100;
      return `Gross Rental Yield: ${grossYield.toFixed(2)}%`;
    }
  },
  "salary": {
    category: "finance",
    title: "Salary Calculator",
    inputs: [
      { id: "hourly", label: "Hourly Wage ($)", type: "number", default: 25 },
      { id: "hours", label: "Hours per Week", type: "number", default: 40 }
    ],
    calculate: (values) => {
      const weekly = values.hourly * values.hours;
      const annual = weekly * 52;
      return `Annual Salary: $${annual.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
  },
  "commission": {
    category: "finance",
    title: "Commission Calculator",
    inputs: [
      { id: "sale", label: "Sale Amount ($)", type: "number", default: 5000 },
      { id: "rate", label: "Commission Rate (%)", type: "number", default: 5 }
    ],
    calculate: (values) => {
      const commission = values.sale * (values.rate / 100);
      return `Commission Earned: $${commission.toFixed(2)}`;
    }
  },
  "loan": {
    category: "finance",
    title: "Loan Calculator",
    inputs: [
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 10000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 5 },
      { id: "months", label: "Loan Term (Months)", type: "number", default: 36 }
    ],
    calculate: (values) => {
      if (values.months <= 0) return "Term must be > 0";
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.months;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalInterest = (monthly * n) - p;
      return `Monthly Payment: $${monthly.toFixed(2)}\nTotal Interest: $${totalInterest.toFixed(2)}`;
    }
  },
  "credit-card-payoff": {
    category: "finance",
    title: "Credit Card Payoff Calculator",
    inputs: [
      { id: "balance", label: "Credit Card Balance ($)", type: "number", default: 5000 },
      { id: "rate", label: "Interest Rate (APR %)", type: "number", default: 18.9 },
      { id: "payment", label: "Monthly Payment ($)", type: "number", default: 150 }
    ],
    calculate: (values) => {
      const b = values.balance;
      const r = (values.rate / 100) / 12;
      const p = values.payment;
      if (p <= b * r) return "Payment too low to cover interest.";
      const months = -Math.log(1 - (b * r) / p) / Math.log(1 + r);
      const totalPaid = months * p;
      const totalInterest = totalPaid - b;
      return `Months to Payoff: ${Math.ceil(months)}\nTotal Interest: $${totalInterest.toFixed(2)}`;
    }
  },
  "debt-consolidation": {
    category: "finance",
    title: "Debt Consolidation Calculator",
    inputs: [
      { id: "totalDebt", label: "Total Debt ($)", type: "number", default: 15000 },
      { id: "oldRate", label: "Average Old APR (%)", type: "number", default: 20 },
      { id: "newRate", label: "New Consolidation APR (%)", type: "number", default: 10 },
      { id: "years", label: "Payoff Time (Years)", type: "number", default: 3 }
    ],
    calculate: (values) => {
      const d = values.totalDebt;
      const t = values.years * 12;
      const r1 = (values.oldRate / 100) / 12;
      const r2 = (values.newRate / 100) / 12;
      const oldPmt = (d * r1 * Math.pow(1 + r1, t)) / (Math.pow(1 + r1, t) - 1);
      const newPmt = (d * r2 * Math.pow(1 + r2, t)) / (Math.pow(1 + r2, t) - 1);
      const savings = (oldPmt - newPmt) * t;
      return `New Monthly Payment: $${newPmt.toFixed(2)}\nTotal Saved: $${savings.toFixed(2)}`;
    }
  },
  "student-loan": {
    category: "finance",
    title: "Student Loan Calculator",
    inputs: [
      { id: "principal", label: "Student Loan Amount ($)", type: "number", default: 30000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 4.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 10 }
    ],
    calculate: (values) => {
      if (values.years <= 0) return "Term must be > 0";
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return `Monthly Payment: $${monthly.toFixed(2)}`;
    }
  },
  "inflation": {
    category: "finance",
    title: "Inflation Calculator",
    inputs: [
      { id: "amount", label: "Initial Amount ($)", type: "number", default: 100 },
      { id: "rate", label: "Average Inflation Rate (%)", type: "number", default: 3 },
      { id: "years", label: "Years", type: "number", default: 10 }
    ],
    calculate: (values) => {
      const futureValue = values.amount * Math.pow(1 + (values.rate / 100), values.years);
      return `Future Cost: $${futureValue.toFixed(2)}`;
    }
  },
  "sales-tax": {
    category: "finance",
    title: "Sales Tax Calculator",
    inputs: [
      { id: "price", label: "Price Before Tax ($)", type: "number", default: 100 },
      { id: "rate", label: "Sales Tax Rate (%)", type: "number", default: 7.5 }
    ],
    calculate: (values) => {
      const taxAmount = values.price * (values.rate / 100);
      const total = values.price + taxAmount;
      return `Tax Amount: $${taxAmount.toFixed(2)}\nTotal Price: $${total.toFixed(2)}`;
    }
  },
  "basic": {
    category: "math",
    title: "Basic Calculator",
    inputs: [
      { id: "num1", label: "Number 1", type: "number", default: 10 },
      { id: "num2", label: "Number 2", type: "number", default: 5 }
    ],
    calculate: (values) => {
      const a = values.num1;
      const b = values.num2;
      return `Addition: ${a + b}\nSubtraction: ${a - b}\nMultiplication: ${a * b}\nDivision: ${b !== 0 ? (a / b) : 'Error (Divide by 0)'}`;
    }
  },
  "fraction": {
    category: "math",
    title: "Fraction Calculator",
    inputs: [
      { id: "n1", label: "Numerator 1", type: "number", default: 1 },
      { id: "d1", label: "Denominator 1", type: "number", default: 2 },
      { id: "n2", label: "Numerator 2", type: "number", default: 1 },
      { id: "d2", label: "Denominator 2", type: "number", default: 4 }
    ],
    calculate: (values) => {
      if (values.d1 === 0 || values.d2 === 0) return "Denominator cannot be zero";
      const n = (values.n1 * values.d2) + (values.n2 * values.d1);
      const d = values.d1 * values.d2;
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const divisor = Math.abs(gcd(n, d));
      if (d/divisor === 1) return `Sum: ${n/divisor}`;
      return `Sum: ${n/divisor} / ${d/divisor}`;
    }
  },
  "rng": {
    category: "math",
    title: "Random Number Generator",
    inputs: [
      { id: "min", label: "Minimum Value", type: "number", default: 1 },
      { id: "max", label: "Maximum Value", type: "number", default: 100 }
    ],
    calculate: (values) => {
      if (values.min >= values.max) return "Min must be less than Max";
      const rand = Math.floor(Math.random() * (values.max - values.min + 1)) + values.min;
      return `Random Number:\n${rand}`;
    }
  },
  "percent-error": {
    category: "math",
    title: "Percent Error Calculator",
    inputs: [
      { id: "observed", label: "Observed Value", type: "number", default: 10 },
      { id: "trueValue", label: "True Value", type: "number", default: 12 }
    ],
    calculate: (values) => {
      if (values.trueValue === 0) return "Error: True value cannot be 0";
      const result = (Math.abs(values.observed - values.trueValue) / Math.abs(values.trueValue)) * 100;
      return `${result.toFixed(2)}%`;
    }
  },
  "exponent": {
    category: "math",
    title: "Exponent Calculator",
    inputs: [
      { id: "base", label: "Base (x)", type: "number", default: 2 },
      { id: "power", label: "Exponent (y)", type: "number", default: 8 }
    ],
    calculate: (values) => {
      const result = Math.pow(values.base, values.power);
      return `${values.base}^${values.power} = ${result.toLocaleString('en-US', {maximumFractionDigits: 6})}`;
    }
  },
  "binary": {
    category: "math",
    title: "Binary Calculator",
    inputs: [
      { id: "decimal", label: "Decimal Number", type: "number", default: 255 }
    ],
    calculate: (values) => {
      const num = Math.floor(values.decimal);
      if (num < 0) return "Please enter a positive integer";
      return `Binary: ${num.toString(2)}\nHex: ${num.toString(16).toUpperCase()}\nOctal: ${num.toString(8)}`;
    }
  },
  "hex": {
    category: "math",
    title: "Hex Calculator",
    inputs: [
      { id: "decimal", label: "Decimal Number", type: "number", default: 4095 }
    ],
    calculate: (values) => {
      const num = Math.floor(values.decimal);
      if (num < 0) return "Please enter a positive integer";
      return `Hexadecimal:\n#${num.toString(16).toUpperCase()}`;
    }
  },
  "volume": {
    category: "math",
    title: "Volume Calculator",
    inputs: [
      { id: "length", label: "Length", type: "number", default: 10 },
      { id: "width", label: "Width", type: "number", default: 5 },
      { id: "height", label: "Height", type: "number", default: 4 }
    ],
    calculate: (values) => {
      const boxVolume = values.length * values.width * values.height;
      return `Box Volume: ${boxVolume.toFixed(2)} cubic units`;
    }
  },
  "area": {
    category: "math",
    title: "Area Calculator",
    inputs: [
      { id: "length", label: "Length / Base", type: "number", default: 10 },
      { id: "width", label: "Width / Height", type: "number", default: 5 }
    ],
    calculate: (values) => {
      const rectArea = values.length * values.width;
      const triArea = (values.length * values.width) / 2;
      return `Rectangle Area: ${rectArea.toFixed(2)}\nTriangle Area: ${triArea.toFixed(2)}`;
    }
  },
  "bmr": {
    category: "health",
    title: "BMR Calculator",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "age", label: "Age (Years)", type: "number", default: 30 },
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", default: 1 }
    ],
    calculate: (values) => {
      let bmr = (10 * values.weight) + (6.25 * values.height) - (5 * values.age);
      bmr = values.gender === 1 ? bmr + 5 : bmr - 161;
      return `Basal Metabolic Rate:\n${Math.round(bmr)} Calories/day`;
    }
  },
  "ideal-weight": {
    category: "health",
    title: "Ideal Weight Calculator",
    inputs: [
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", default: 1 }
    ],
    calculate: (values) => {
      const inchesOver5Ft = (values.height / 2.54) - 60;
      if (inchesOver5Ft < 0) return "Height must be > 5 feet (152.4 cm)";
      const baseWeight = values.gender === 1 ? 52 : 49;
      const factor = values.gender === 1 ? 1.9 : 1.7;
      const idealKg = baseWeight + (factor * inchesOver5Ft);
      return `Ideal Weight:\n${idealKg.toFixed(1)} kg (${(idealKg * 2.20462).toFixed(1)} lbs)`;
    }
  },
  "pace": {
    category: "health",
    title: "Pace Calculator",
    inputs: [
      { id: "distance", label: "Distance (km)", type: "number", default: 5 },
      { id: "minutes", label: "Time (Minutes)", type: "number", default: 25 },
      { id: "seconds", label: "Time (Seconds)", type: "number", default: 0 }
    ],
    calculate: (values) => {
      if (values.distance <= 0) return "Distance must be > 0";
      const totalMinutes = values.minutes + (values.seconds / 60);
      const pacePerKm = totalMinutes / values.distance;
      const paceMins = Math.floor(pacePerKm);
      const paceSecs = Math.round((pacePerKm - paceMins) * 60);
      return `Pace:\n${paceMins}:${paceSecs.toString().padStart(2, '0')} per km`;
    }
  },
  "mileage": {
    category: "other",
    title: "Mileage Calculator",
    inputs: [
      { id: "distance", label: "Distance Driven (Miles)", type: "number", default: 300 },
      { id: "fuel", label: "Fuel Used (Gallons)", type: "number", default: 12 },
      { id: "price", label: "Fuel Price ($/Gallon)", type: "number", default: 3.50 }
    ],
    calculate: (values) => {
      if (values.fuel <= 0) return "Fuel used must be > 0";
      const mpg = values.distance / values.fuel;
      const totalCost = values.fuel * values.price;
      const costPerMile = totalCost / values.distance;
      return `${mpg.toFixed(1)} MPG\nTotal Cost: $${totalCost.toFixed(2)}\nCost/Mile: $${costPerMile.toFixed(2)}`;
    }
  },
  "time": {
    category: "other",
    title: "Time Calculator",
    inputs: [
      { id: "hours", label: "Hours", type: "number", default: 2 },
      { id: "minutes", label: "Minutes", type: "number", default: 30 },
      { id: "seconds", label: "Seconds", type: "number", default: 0 }
    ],
    calculate: (values) => {
      const totalSeconds = (values.hours * 3600) + (values.minutes * 60) + values.seconds;
      return `Total Time:\n${totalSeconds.toLocaleString()} Seconds\n${(totalSeconds / 60).toFixed(2)} Minutes`;
    }
  },
  "age": {
    category: "other",
    title: "Age Calculator",
    inputs: [
      { id: "byear", label: "Birth Year", type: "number", default: 1990 },
      { id: "bmonth", label: "Birth Month (1-12)", type: "number", default: 5 },
      { id: "cyear", label: "Current Year", type: "number", default: new Date().getFullYear() },
      { id: "cmonth", label: "Current Month", type: "number", default: new Date().getMonth() + 1 }
    ],
    calculate: (values) => {
      let age = values.cyear - values.byear;
      if (values.cmonth < values.bmonth) age--;
      return `Age: ${age} years old`;
    }
  },
};
