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
    description: "Calculate your semester GPA from up to 5 courses. Enter credits and grade points (A=4.0, B=3.0, C=2.0, D=1.0, F=0).",
    inputs: [
      { id: "c1cr", label: "Course 1 Credits", type: "number", default: 3, min: 0, max: 6 },
      { id: "c1gr", label: "Course 1 Grade (4.0=A, 3.7=A-, 3.3=B+, 3.0=B, 2.7=B-, 2.3=C+, 2.0=C, 1.0=D, 0=F)", type: "number", default: 4.0, min: 0, max: 4, step: 0.1 },
      { id: "c2cr", label: "Course 2 Credits", type: "number", default: 4, min: 0, max: 6 },
      { id: "c2gr", label: "Course 2 Grade Points", type: "number", default: 3.7, min: 0, max: 4, step: 0.1 },
      { id: "c3cr", label: "Course 3 Credits", type: "number", default: 3, min: 0, max: 6 },
      { id: "c3gr", label: "Course 3 Grade Points", type: "number", default: 3.3, min: 0, max: 4, step: 0.1 },
      { id: "c4cr", label: "Course 4 Credits (0 to skip)", type: "number", default: 3, min: 0, max: 6 },
      { id: "c4gr", label: "Course 4 Grade Points", type: "number", default: 3.0, min: 0, max: 4, step: 0.1 },
      { id: "c5cr", label: "Course 5 Credits (0 to skip)", type: "number", default: 0, min: 0, max: 6 },
      { id: "c5gr", label: "Course 5 Grade Points", type: "number", default: 3.0, min: 0, max: 4, step: 0.1 },
    ],
    calculate: (v) => {
      const courses = [
        { cr: v.c1cr, gr: v.c1gr },
        { cr: v.c2cr, gr: v.c2gr },
        { cr: v.c3cr, gr: v.c3gr },
        { cr: v.c4cr, gr: v.c4gr },
        { cr: v.c5cr, gr: v.c5gr },
      ].filter(c => c.cr > 0);
      if (courses.length === 0) return "GPA: 0.00\nTotal Credits: 0 credits\nStatus: Add at least one course with credits > 0";
      const totalCr = courses.reduce((s, c) => s + c.cr, 0);
      const totalPts = courses.reduce((s, c) => s + c.cr * c.gr, 0);
      const gpa = totalPts / totalCr;
      const letter = gpa >= 3.85 ? 'A' : gpa >= 3.5 ? 'A-' : gpa >= 3.15 ? 'B+' : gpa >= 2.85 ? 'B' : gpa >= 2.5 ? 'B-' : gpa >= 2.15 ? 'C+' : gpa >= 1.85 ? 'C' : gpa >= 1.0 ? 'D' : 'F';
      const standing = gpa >= 3.5 ? "Dean's List" : gpa >= 3.0 ? "Good Standing" : gpa >= 2.0 ? "Satisfactory" : "Academic Probation";
      return `GPA: ${gpa.toFixed(2)}\nTotal Credits: ${totalCr} credits\nTotal Grade Points: ${totalPts.toFixed(1)}\nLetter Equivalent: ${letter}\nAcademic Standing: ${standing}`;
    }
  },

  "scientific": {
    category: "math",
    title: "Scientific",
    description: "Perform advanced mathematical operations including trigonometry, logarithms, and exponentiation.",
    inputs: [
      { id: "x", label: "Value (x)", type: "number", default: 45 },
      { id: "y", label: "Value (y) - used for x^y, y√x", type: "number", default: 2 },
      { 
        id: "op", 
        label: "Operation", 
        type: "select", 
        default: "sin",
        options: [
          { label: "sin(x) - Sine (degrees)", value: "sin" },
          { label: "cos(x) - Cosine (degrees)", value: "cos" },
          { label: "tan(x) - Tangent (degrees)", value: "tan" },
          { label: "asin(x) - Arc Sine", value: "asin" },
          { label: "acos(x) - Arc Cosine", value: "acos" },
          { label: "atan(x) - Arc Tangent", value: "atan" },
          { label: "ln(x) - Natural Log", value: "ln" },
          { label: "log10(x) - Base 10 Log", value: "log10" },
          { label: "sqrt(x) - Square Root", value: "sqrt" },
          { label: "x^2 - Square", value: "square" },
          { label: "x^y - Exponentiation", value: "power" },
          { label: "y√x - y-th Root of x", value: "nth_root" },
          { label: "e^x - Exponential", value: "exp" },
          { label: "x! - Factorial", value: "factorial" }
        ]
      }
    ],
    calculate: (values) => {
      const x = values.x;
      const y = values.y;
      const op = values.op;
      
      const degToRad = Math.PI / 180;
      let res = 0;
      let label = "";
      
      try {
        switch(op) {
          case "sin": res = Math.sin(x * degToRad); label = `sin(${x}°)`; break;
          case "cos": res = Math.cos(x * degToRad); label = `cos(${x}°)`; break;
          case "tan": res = Math.tan(x * degToRad); label = `tan(${x}°)`; break;
          case "asin": res = Math.asin(x) / degToRad; label = `asin(${x})`; break;
          case "acos": res = Math.acos(x) / degToRad; label = `acos(${x})`; break;
          case "atan": res = Math.atan(x) / degToRad; label = `atan(${x})`; break;
          case "ln": res = Math.log(x); label = `ln(${x})`; break;
          case "log10": res = Math.log10(x); label = `log10(${x})`; break;
          case "sqrt": res = Math.sqrt(x); label = `√${x}`; break;
          case "square": res = Math.pow(x, 2); label = `${x}²`; break;
          case "power": res = Math.pow(x, y); label = `${x}^${y}`; break;
          case "nth_root": res = Math.pow(x, 1/y); label = `${y}√${x}`; break;
          case "exp": res = Math.exp(x); label = `e^${x}`; break;
          case "factorial": 
            if (x < 0 || !Number.isInteger(x)) return "Factorial is only defined for non-negative integers.";
            res = 1;
            for(let i = 2; i <= x; i++) res *= i;
            label = `${x}!`;
            break;
        }
        
        if (isNaN(res) || !isFinite(res)) return `${label} = Undefined / Error`;
        const formattedRes = parseFloat(res.toFixed(10)).toString();
        
        return `${label} = ${formattedRes}`;
      } catch (e) {
        return "Mathematical error. Please check your inputs.";
      }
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

  // ── FINANCE: Missing calculators ──────────────────────────────────────────

  "401k": {
    category: "finance",
    title: "401K Calculator",
    description: "Project your 401(k) retirement balance with employer match and annual growth.",
    inputs: [
      { id: "salary", label: "Annual Salary ($)", type: "number", default: 70000 },
      { id: "contrib", label: "Your Contribution (%)", type: "number", default: 6 },
      { id: "match", label: "Employer Match (%)", type: "number", default: 3 },
      { id: "balance", label: "Current Balance ($)", type: "number", default: 25000 },
      { id: "rate", label: "Annual Return (%)", type: "number", default: 7 },
      { id: "years", label: "Years Until Retirement", type: "number", default: 25 }
    ],
    calculate: (v) => {
      const annualContrib = v.salary * (v.contrib / 100);
      const annualMatch = v.salary * (Math.min(v.match, v.contrib) / 100);
      const totalAnnual = annualContrib + annualMatch;
      const r = v.rate / 100;
      const fvBalance = v.balance * Math.pow(1 + r, v.years);
      const fvContrib = r === 0 ? totalAnnual * v.years : totalAnnual * (Math.pow(1 + r, v.years) - 1) / r;
      const total = fvBalance + fvContrib;
      const totalContrib = totalAnnual * v.years + v.balance;
      const growth = total - totalContrib;
      return `Projected Balance: $${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nYour Contributions: $${(annualContrib * v.years).toLocaleString('en-US', {maximumFractionDigits: 0})}\nEmployer Match: $${(annualMatch * v.years).toLocaleString('en-US', {maximumFractionDigits: 0})}\nInvestment Growth: $${growth.toLocaleString('en-US', {maximumFractionDigits: 0})}`;
    }
  },

  "average-return": {
    category: "finance",
    title: "Average Return Calculator",
    description: "Calculate the average annual return of an investment over multiple years.",
    inputs: [
      { id: "start", label: "Starting Value ($)", type: "number", default: 10000 },
      { id: "end", label: "Ending Value ($)", type: "number", default: 18000 },
      { id: "years", label: "Number of Years", type: "number", default: 5 }
    ],
    calculate: (v) => {
      if (v.start <= 0 || v.years <= 0) return "Invalid input";
      const cagr = (Math.pow(v.end / v.start, 1 / v.years) - 1) * 100;
      const simple = ((v.end - v.start) / v.start / v.years) * 100;
      const totalReturn = ((v.end - v.start) / v.start) * 100;
      return `CAGR (Compound Annual Growth Rate): ${cagr.toFixed(2)}%\nSimple Annual Return: ${simple.toFixed(2)}%\nTotal Return: ${totalReturn.toFixed(2)}%\nTotal Gain: $${(v.end - v.start).toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "boat-loan": {
    category: "finance",
    title: "Boat Loan Calculator",
    description: "Estimate monthly payments and total cost for a boat or marine loan.",
    inputs: [
      { id: "price", label: "Boat Price ($)", type: "number", default: 45000 },
      { id: "down", label: "Down Payment ($)", type: "number", default: 9000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 7.5 },
      { id: "months", label: "Loan Term (Months)", type: "number", default: 120 }
    ],
    calculate: (v) => {
      const principal = v.price - v.down;
      if (principal <= 0) return "Fully paid with down payment!";
      const r = (v.rate / 100) / 12;
      const n = v.months;
      const pmt = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPaid = pmt * n + v.down;
      const totalInterest = (pmt * n) - principal;
      return `Monthly Payment: $${pmt.toFixed(2)}\nTotal Interest: $${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2})}\nTotal Cost: $${totalPaid.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "bond": {
    category: "finance",
    title: "Bond Calculator",
    description: "Calculate bond price, yield to maturity, and current yield.",
    inputs: [
      { id: "face", label: "Face Value ($)", type: "number", default: 1000 },
      { id: "coupon", label: "Annual Coupon Rate (%)", type: "number", default: 5 },
      { id: "ytm", label: "Yield to Maturity (%)", type: "number", default: 6 },
      { id: "years", label: "Years to Maturity", type: "number", default: 10 }
    ],
    calculate: (v) => {
      const c = v.face * (v.coupon / 100);
      const r = v.ytm / 100;
      const n = v.years;
      const price = c * (1 - Math.pow(1 + r, -n)) / r + v.face * Math.pow(1 + r, -n);
      const currentYield = (c / price) * 100;
      const premium = price - v.face;
      return `Bond Price: $${price.toFixed(2)}\nCurrent Yield: ${currentYield.toFixed(3)}%\nAnnual Coupon: $${c.toFixed(2)}\n${premium >= 0 ? 'Premium' : 'Discount'}: $${Math.abs(premium).toFixed(2)}`;
    }
  },

  "budget": {
    category: "finance",
    title: "Budget Calculator",
    description: "Plan your monthly budget using the 50/30/20 rule.",
    inputs: [
      { id: "income", label: "Monthly Net Income ($)", type: "number", default: 5000 },
      { id: "housing", label: "Housing ($)", type: "number", default: 1200 },
      { id: "food", label: "Food & Groceries ($)", type: "number", default: 400 },
      { id: "transport", label: "Transportation ($)", type: "number", default: 300 },
      { id: "utilities", label: "Utilities & Bills ($)", type: "number", default: 200 },
      { id: "entertainment", label: "Entertainment ($)", type: "number", default: 250 },
      { id: "savings", label: "Savings ($)", type: "number", default: 500 }
    ],
    calculate: (v) => {
      const needs = v.housing + v.food + v.transport + v.utilities;
      const wants = v.entertainment;
      const savings = v.savings;
      const totalSpent = needs + wants + savings;
      const remaining = v.income - totalSpent;
      return `Total Expenses: $${totalSpent.toFixed(2)}\nNeeds (50%): $${needs.toFixed(2)} (${((needs/v.income)*100).toFixed(1)}%)\nWants (30%): $${wants.toFixed(2)} (${((wants/v.income)*100).toFixed(1)}%)\nSavings (20%): $${savings.toFixed(2)} (${((savings/v.income)*100).toFixed(1)}%)\nRemaining: $${remaining.toFixed(2)}`;
    }
  },

  "business-loan": {
    category: "finance",
    title: "Business Loan Calculator",
    description: "Calculate monthly payments and total cost for a business loan.",
    inputs: [
      { id: "amount", label: "Loan Amount ($)", type: "number", default: 150000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 8.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 5 },
      { id: "origination", label: "Origination Fee (%)", type: "number", default: 1 }
    ],
    calculate: (v) => {
      const fee = v.amount * (v.origination / 100);
      const n = v.years * 12;
      const r = (v.rate / 100) / 12;
      const pmt = r === 0 ? v.amount / n : (v.amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalInterest = pmt * n - v.amount;
      const totalCost = pmt * n + fee;
      return `Monthly Payment: $${pmt.toFixed(2)}\nOrigination Fee: $${fee.toFixed(2)}\nTotal Interest: $${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2})}\nTotal Cost of Loan: $${totalCost.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "canadian-mortgage": {
    category: "finance",
    title: "Canadian Mortgage Calculator",
    description: "Calculate Canadian mortgage with semi-annual compounding per Bank Act.",
    inputs: [
      { id: "principal", label: "Loan Amount ($CAD)", type: "number", default: 400000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 5.5 },
      { id: "years", label: "Amortization (Years)", type: "number", default: 25 },
      { id: "term", label: "Mortgage Term (Years)", type: "number", default: 5 }
    ],
    calculate: (v) => {
      // Canadian semi-annual compounding
      const effectiveMonthly = Math.pow(1 + (v.rate / 100) / 2, 1 / 6) - 1;
      const n = v.years * 12;
      const pmt = (v.principal * effectiveMonthly * Math.pow(1 + effectiveMonthly, n)) / (Math.pow(1 + effectiveMonthly, n) - 1);
      const totalPaid = pmt * n;
      const totalInterest = totalPaid - v.principal;
      // Balance at end of term
      const termMonths = v.term * 12;
      const balance = v.principal * Math.pow(1 + effectiveMonthly, termMonths) - pmt * (Math.pow(1 + effectiveMonthly, termMonths) - 1) / effectiveMonthly;
      return `Monthly Payment: $${pmt.toFixed(2)} CAD\nTotal Interest: $${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2})} CAD\nBalance at End of Term: $${balance.toLocaleString('en-US', {minimumFractionDigits: 2})} CAD\nEffective Annual Rate: ${((Math.pow(1 + (v.rate/100)/2, 2) - 1) * 100).toFixed(3)}%`;
    }
  },

  "cd": {
    category: "finance",
    title: "CD Calculator",
    description: "Calculate Certificate of Deposit earnings and maturity value.",
    inputs: [
      { id: "principal", label: "Initial Deposit ($)", type: "number", default: 10000 },
      { id: "rate", label: "Annual APY (%)", type: "number", default: 5.0 },
      { id: "months", label: "CD Term (Months)", type: "number", default: 12 }
    ],
    calculate: (v) => {
      const years = v.months / 12;
      const maturity = v.principal * Math.pow(1 + v.rate / 100, years);
      const interest = maturity - v.principal;
      const monthlyInterest = interest / v.months;
      return `Maturity Value: $${maturity.toFixed(2)}\nInterest Earned: $${interest.toFixed(2)}\nAverage Monthly Interest: $${monthlyInterest.toFixed(2)}\nEffective Monthly Rate: ${((v.rate / 100) / 12 * 100).toFixed(4)}%`;
    }
  },

  "college-cost": {
    category: "finance",
    title: "College Cost Calculator",
    description: "Estimate total college costs and savings needed to fund education.",
    inputs: [
      { id: "annual_cost", label: "Current Annual College Cost ($)", type: "number", default: 35000 },
      { id: "years_until", label: "Years Until College", type: "number", default: 10 },
      { id: "duration", label: "Years in College", type: "number", default: 4 },
      { id: "inflation", label: "Education Inflation Rate (%)", type: "number", default: 5 },
      { id: "return", label: "Investment Return (%)", type: "number", default: 7 }
    ],
    calculate: (v) => {
      const inflRate = v.inflation / 100;
      const retRate = v.return / 100;
      let totalCost = 0;
      for (let i = 0; i < v.duration; i++) {
        totalCost += v.annual_cost * Math.pow(1 + inflRate, v.years_until + i);
      }
      // Monthly savings needed
      const n = v.years_until * 12;
      const r = retRate / 12;
      const monthly = r === 0 ? totalCost / n : totalCost * r / (Math.pow(1 + r, n) - 1);
      return `Projected Total Cost: $${totalCost.toLocaleString('en-US', {minimumFractionDigits: 2})}\nFirst Year Cost: $${(v.annual_cost * Math.pow(1 + inflRate, v.years_until)).toFixed(2)}\nMonthly Savings Needed: $${monthly.toFixed(2)}\nAnnual Savings Needed: $${(monthly * 12).toFixed(2)}`;
    }
  },

  "credit-card": {
    category: "finance",
    title: "Credit Card Calculator",
    description: "See how long it takes to pay off a credit card with minimum or fixed payments.",
    inputs: [
      { id: "balance", label: "Current Balance ($)", type: "number", default: 5000 },
      { id: "rate", label: "Annual Interest Rate (APR %)", type: "number", default: 22.99 },
      { id: "payment", label: "Monthly Payment ($)", type: "number", default: 200 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      if (v.payment <= v.balance * r) return "Payment is too low to cover interest. Please increase payment amount.";
      const months = -Math.log(1 - (v.balance * r) / v.payment) / Math.log(1 + r);
      const totalPaid = v.payment * months;
      const totalInterest = totalPaid - v.balance;
      const years = Math.floor(months / 12);
      const rem = Math.ceil(months % 12);
      return `Payoff Time: ${years > 0 ? years + ' yr ' : ''}${rem} mo\nTotal Paid: $${totalPaid.toFixed(2)}\nTotal Interest: $${totalInterest.toFixed(2)}\nMonthly Interest: $${(v.balance * r).toFixed(2)}`;
    }
  },

  "debt-payoff": {
    category: "finance",
    title: "Debt Payoff Calculator",
    description: "Plan your debt payoff using avalanche or snowball methods.",
    inputs: [
      { id: "debt1", label: "Debt 1 Balance ($)", type: "number", default: 8000 },
      { id: "rate1", label: "Debt 1 Interest (%)", type: "number", default: 24 },
      { id: "debt2", label: "Debt 2 Balance ($)", type: "number", default: 5000 },
      { id: "rate2", label: "Debt 2 Interest (%)", type: "number", default: 18 },
      { id: "monthly", label: "Total Monthly Payment ($)", type: "number", default: 600 }
    ],
    calculate: (v) => {
      const totalDebt = v.debt1 + v.debt2;
      const avgRate = (v.debt1 * v.rate1 + v.debt2 * v.rate2) / totalDebt;
      const r = (avgRate / 100) / 12;
      const months = r === 0 ? totalDebt / v.monthly : -Math.log(1 - (totalDebt * r) / v.monthly) / Math.log(1 + r);
      const totalPaid = v.monthly * months;
      const totalInterest = totalPaid - totalDebt;
      return `Total Debt: $${totalDebt.toLocaleString('en-US', {minimumFractionDigits: 2})}\nAvg Interest Rate: ${avgRate.toFixed(2)}%\nPayoff Time: ~${Math.ceil(months)} months\nTotal Interest: $${totalInterest.toFixed(2)}\nTotal Paid: $${totalPaid.toFixed(2)}`;
    }
  },

  "depreciation": {
    category: "finance",
    title: "Depreciation Calculator",
    description: "Calculate straight-line and declining balance depreciation.",
    inputs: [
      { id: "cost", label: "Asset Cost ($)", type: "number", default: 50000 },
      { id: "salvage", label: "Salvage Value ($)", type: "number", default: 5000 },
      { id: "life", label: "Useful Life (Years)", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const depBase = v.cost - v.salvage;
      const slAnnual = depBase / v.life;
      const slRate = (slAnnual / v.cost) * 100;
      const dbRate = (2 / v.life) * 100;
      const dbYear1 = v.cost * (dbRate / 100);
      const bookValue1 = v.cost - dbYear1;
      return `Straight-Line:\n  Annual Depreciation: $${slAnnual.toFixed(2)}\n  Rate: ${slRate.toFixed(2)}%\n  Book Value (Yr 1): $${(v.cost - slAnnual).toFixed(2)}\n\nDouble Declining Balance:\n  Year 1 Depreciation: $${dbYear1.toFixed(2)}\n  Year 1 Book Value: $${bookValue1.toFixed(2)}\n  DB Rate: ${dbRate.toFixed(2)}%`;
    }
  },

  "discount": {
    category: "finance",
    title: "Discount Calculator",
    description: "Calculate discounted price, savings amount, and final price after discount.",
    inputs: [
      { id: "original", label: "Original Price ($)", type: "number", default: 120 },
      { id: "discount", label: "Discount (%)", type: "number", default: 25 }
    ],
    calculate: (v) => {
      const savings = v.original * (v.discount / 100);
      const finalPrice = v.original - savings;
      const priceFor2 = finalPrice * 2;
      return `Final Price: $${finalPrice.toFixed(2)}\nYou Save: $${savings.toFixed(2)}\nDiscount Amount: $${savings.toFixed(2)}\nBuy 2 for: $${priceFor2.toFixed(2)}`;
    }
  },

  "finance": {
    category: "finance",
    title: "Finance Calculator",
    description: "Solve for any variable in time-value-of-money problems (PV, FV, PMT, Rate, N).",
    inputs: [
      { id: "pv", label: "Present Value ($)", type: "number", default: 10000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 6 },
      { id: "years", label: "Number of Years", type: "number", default: 10 },
      { id: "pmt", label: "Annual Payment ($)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const r = v.rate / 100;
      const n = v.years;
      const fv = v.pv * Math.pow(1 + r, n) + (r === 0 ? v.pmt * n : v.pmt * (Math.pow(1 + r, n) - 1) / r);
      const totalContrib = v.pmt * n;
      const interest = fv - v.pv - totalContrib;
      return `Future Value: $${fv.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\nTotal Contributions: $${totalContrib.toFixed(2)}\nInterest Earned: $${interest.toFixed(2)}\nTotal Growth: ${((fv / v.pv - 1) * 100).toFixed(2)}%`;
    }
  },

  "future-value": {
    category: "finance",
    title: "Future Value Calculator",
    description: "Calculate the future value of a lump sum or series of cash flows.",
    inputs: [
      { id: "pv", label: "Present Value ($)", type: "number", default: 5000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 7 },
      { id: "years", label: "Number of Years", type: "number", default: 10 },
      { id: "freq", label: "Compounding (1=Annual, 12=Monthly, 365=Daily)", type: "number", default: 12 }
    ],
    calculate: (v) => {
      const n = v.freq * v.years;
      const r = (v.rate / 100) / v.freq;
      const fv = v.pv * Math.pow(1 + r, n);
      const gain = fv - v.pv;
      return `Future Value: $${fv.toLocaleString('en-US', {minimumFractionDigits: 2})}\nTotal Gain: $${gain.toLocaleString('en-US', {minimumFractionDigits: 2})}\nReturn: ${((gain / v.pv) * 100).toFixed(2)}%\nEffective Annual Rate: ${((Math.pow(1 + (v.rate/100)/v.freq, v.freq) - 1) * 100).toFixed(3)}%`;
    }
  },

  "interest-rate": {
    category: "finance",
    title: "Interest Rate Calculator",
    description: "Find the implied interest rate given present value, future value, and time.",
    inputs: [
      { id: "pv", label: "Present Value ($)", type: "number", default: 10000 },
      { id: "fv", label: "Future Value ($)", type: "number", default: 15000 },
      { id: "years", label: "Number of Years", type: "number", default: 5 }
    ],
    calculate: (v) => {
      if (v.pv <= 0 || v.years <= 0) return "Invalid input values.";
      const rate = (Math.pow(v.fv / v.pv, 1 / v.years) - 1) * 100;
      const totalReturn = ((v.fv - v.pv) / v.pv) * 100;
      const monthlyRate = (Math.pow(1 + rate / 100, 1 / 12) - 1) * 100;
      return `Annual Interest Rate: ${rate.toFixed(4)}%\nMonthly Rate: ${monthlyRate.toFixed(4)}%\nTotal Return: ${totalReturn.toFixed(2)}%\nTotal Gain: $${(v.fv - v.pv).toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "irr": {
    category: "finance",
    title: "IRR Calculator",
    description: "Calculate Internal Rate of Return for an investment project.",
    inputs: [
      { id: "initial", label: "Initial Investment ($)", type: "number", default: -50000 },
      { id: "cf1", label: "Year 1 Cash Flow ($)", type: "number", default: 15000 },
      { id: "cf2", label: "Year 2 Cash Flow ($)", type: "number", default: 18000 },
      { id: "cf3", label: "Year 3 Cash Flow ($)", type: "number", default: 20000 },
      { id: "cf4", label: "Year 4 Cash Flow ($)", type: "number", default: 22000 }
    ],
    calculate: (v) => {
      const cfs = [v.initial, v.cf1, v.cf2, v.cf3, v.cf4];
      const npv = (r: number) => cfs.reduce((sum, cf, t) => sum + cf / Math.pow(1 + r, t), 0);
      let r = 0.1;
      for (let i = 0; i < 1000; i++) {
        const f = npv(r);
        const df = cfs.reduce((sum, cf, t) => sum - t * cf / Math.pow(1 + r, t + 1), 0);
        const rNew = r - f / df;
        if (Math.abs(rNew - r) < 0.00001) { r = rNew; break; }
        r = rNew;
      }
      const irr = r * 100;
      const totalInvested = Math.abs(v.initial);
      const totalReturned = v.cf1 + v.cf2 + v.cf3 + v.cf4;
      return `IRR: ${irr.toFixed(2)}%\nTotal Invested: $${totalInvested.toLocaleString('en-US')}\nTotal Cash Flows: $${totalReturned.toLocaleString('en-US')}\nNet Profit: $${(totalReturned - totalInvested).toLocaleString('en-US')}`;
    }
  },

  "lease": {
    category: "finance",
    title: "Lease Calculator",
    description: "Calculate monthly lease payments for any asset.",
    inputs: [
      { id: "value", label: "Asset Value ($)", type: "number", default: 30000 },
      { id: "residual", label: "Residual/Buyout Value ($)", type: "number", default: 15000 },
      { id: "rate", label: "Money Factor (× 2400 = APR %)", type: "number", default: 0.0025 },
      { id: "months", label: "Lease Term (Months)", type: "number", default: 36 }
    ],
    calculate: (v) => {
      const depreciation = (v.value - v.residual) / v.months;
      const financeCharge = (v.value + v.residual) * v.rate;
      const monthly = depreciation + financeCharge;
      const totalLease = monthly * v.months;
      const apr = v.rate * 2400;
      return `Monthly Payment: $${monthly.toFixed(2)}\nDepreciation Cost: $${depreciation.toFixed(2)}/mo\nFinance Charge: $${financeCharge.toFixed(2)}/mo\nTotal Lease Cost: $${totalLease.toFixed(2)}\nEquivalent APR: ${apr.toFixed(2)}%`;
    }
  },

  "margin": {
    category: "finance",
    title: "Margin Calculator",
    description: "Calculate gross profit margin, markup percentage, and net profit.",
    inputs: [
      { id: "cost", label: "Cost ($)", type: "number", default: 40 },
      { id: "revenue", label: "Revenue / Selling Price ($)", type: "number", default: 100 }
    ],
    calculate: (v) => {
      const profit = v.revenue - v.cost;
      const margin = (profit / v.revenue) * 100;
      const markup = (profit / v.cost) * 100;
      return `Gross Profit: $${profit.toFixed(2)}\nProfit Margin: ${margin.toFixed(2)}%\nMarkup: ${markup.toFixed(2)}%\nCost/Revenue Ratio: ${(v.cost / v.revenue * 100).toFixed(2)}%`;
    }
  },

  "mortgage-uk": {
    category: "finance",
    title: "Mortgage Calculator UK",
    description: "UK mortgage calculator with Stamp Duty Land Tax estimate.",
    inputs: [
      { id: "price", label: "Property Price (£)", type: "number", default: 300000 },
      { id: "deposit", label: "Deposit (£)", type: "number", default: 60000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 5.5 },
      { id: "years", label: "Mortgage Term (Years)", type: "number", default: 25 }
    ],
    calculate: (v) => {
      const loan = v.price - v.deposit;
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalInterest = pmt * n - loan;
      // Stamp Duty (England/NI standard rates 2024)
      let sdlt = 0;
      if (v.price > 250000) sdlt += (Math.min(v.price, 925000) - 250000) * 0.05;
      if (v.price > 925000) sdlt += (Math.min(v.price, 1500000) - 925000) * 0.10;
      if (v.price > 1500000) sdlt += (v.price - 1500000) * 0.12;
      const ltv = (loan / v.price) * 100;
      return `Monthly Payment: £${pmt.toFixed(2)}\nTotal Interest: £${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2})}\nLTV Ratio: ${ltv.toFixed(1)}%\nEst. Stamp Duty: £${sdlt.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "mutual-fund": {
    category: "finance",
    title: "Mutual Fund Calculator",
    description: "Calculate mutual fund returns with SIP and expense ratio impact.",
    inputs: [
      { id: "lump", label: "Lump Sum Investment ($)", type: "number", default: 10000 },
      { id: "monthly", label: "Monthly SIP ($)", type: "number", default: 500 },
      { id: "return", label: "Expected Annual Return (%)", type: "number", default: 12 },
      { id: "expense", label: "Expense Ratio (%)", type: "number", default: 1 },
      { id: "years", label: "Investment Period (Years)", type: "number", default: 10 }
    ],
    calculate: (v) => {
      const netReturn = v.return - v.expense;
      const r = netReturn / 100 / 12;
      const n = v.years * 12;
      const fvLump = v.lump * Math.pow(1 + r, n);
      const fvSIP = r === 0 ? v.monthly * n : v.monthly * (Math.pow(1 + r, n) - 1) / r * (1 + r);
      const total = fvLump + fvSIP;
      const invested = v.lump + v.monthly * n;
      const gains = total - invested;
      return `Total Corpus: $${total.toLocaleString('en-US', {minimumFractionDigits: 2})}\nTotal Invested: $${invested.toLocaleString('en-US', {minimumFractionDigits: 2})}\nWealth Gain: $${gains.toLocaleString('en-US', {minimumFractionDigits: 2})}\nNet Annual Return: ${netReturn.toFixed(2)}% (after ${v.expense}% expense ratio)`;
    }
  },

  "payback-period": {
    category: "finance",
    title: "Payback Period Calculator",
    description: "Calculate how long it takes to recover an investment.",
    inputs: [
      { id: "initial", label: "Initial Investment ($)", type: "number", default: 100000 },
      { id: "annual", label: "Annual Cash Inflow ($)", type: "number", default: 25000 },
      { id: "rate", label: "Discount Rate (%) for NPV", type: "number", default: 8 }
    ],
    calculate: (v) => {
      const payback = v.initial / v.annual;
      const years = Math.floor(payback);
      const months = Math.round((payback % 1) * 12);
      const r = v.rate / 100;
      // NPV over payback period
      let npv = -v.initial;
      for (let i = 1; i <= Math.ceil(payback) + 1; i++) {
        npv += v.annual / Math.pow(1 + r, i);
      }
      const roi = ((v.annual * Math.ceil(payback) - v.initial) / v.initial) * 100;
      return `Simple Payback: ${years} years ${months} months\nNPV at ${v.rate}%: $${npv.toFixed(2)}\nAnnual ROI: ${(v.annual / v.initial * 100).toFixed(2)}%\nFirst Year Return: ${(v.annual / v.initial * 100).toFixed(2)}%`;
    }
  },

  "payment": {
    category: "finance",
    title: "Payment Calculator",
    description: "Calculate loan payment for any amount, rate, and term.",
    inputs: [
      { id: "amount", label: "Loan Amount ($)", type: "number", default: 20000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 7 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? v.amount / n : (v.amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = pmt * n;
      const interest = total - v.amount;
      return `Monthly Payment: $${pmt.toFixed(2)}\nTotal Paid: $${total.toFixed(2)}\nTotal Interest: $${interest.toFixed(2)}\nInterest as % of Loan: ${(interest / v.amount * 100).toFixed(2)}%`;
    }
  },

  "percent-off": {
    category: "finance",
    title: "Percent Off Calculator",
    description: "Calculate final price after a percentage discount.",
    inputs: [
      { id: "price", label: "Original Price ($)", type: "number", default: 250 },
      { id: "pct", label: "Percent Off (%)", type: "number", default: 30 }
    ],
    calculate: (v) => {
      const off = v.price * (v.pct / 100);
      const final = v.price - off;
      return `Final Price: $${final.toFixed(2)}\nSavings: $${off.toFixed(2)}\nYou Pay: $${final.toFixed(2)} (${(100 - v.pct).toFixed(0)}% of original)`;
    }
  },

  "personal-loan": {
    category: "finance",
    title: "Personal Loan Calculator",
    description: "Calculate monthly payments and total cost for a personal loan.",
    inputs: [
      { id: "amount", label: "Loan Amount ($)", type: "number", default: 15000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 10.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const pmt = r === 0 ? v.amount / n : (v.amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = pmt * n;
      const interest = total - v.amount;
      return `Monthly Payment: $${pmt.toFixed(2)}\nTotal Interest: $${interest.toFixed(2)}\nTotal Repayment: $${total.toFixed(2)}\nMonthly Interest (Month 1): $${(v.amount * r).toFixed(2)}`;
    }
  },

  "present-value": {
    category: "finance",
    title: "Present Value Calculator",
    description: "Calculate the present value of a future sum or annuity.",
    inputs: [
      { id: "fv", label: "Future Value ($)", type: "number", default: 20000 },
      { id: "rate", label: "Discount Rate (%)", type: "number", default: 6 },
      { id: "years", label: "Number of Years", type: "number", default: 5 },
      { id: "pmt", label: "Annual Payment ($, 0 = lump sum)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const r = v.rate / 100;
      const pvLump = v.fv / Math.pow(1 + r, v.years);
      const pvAnnuity = r === 0 ? v.pmt * v.years : v.pmt * (1 - Math.pow(1 + r, -v.years)) / r;
      const totalPV = pvLump + pvAnnuity;
      const discount = v.fv - pvLump;
      return `Present Value (Lump Sum): $${pvLump.toFixed(2)}\nPresent Value (Annuity): $${pvAnnuity.toFixed(2)}\nTotal Present Value: $${totalPV.toFixed(2)}\nDiscount: $${discount.toFixed(2)}`;
    }
  },

  "repayment": {
    category: "finance",
    title: "Repayment Calculator",
    description: "Calculate repayment amount and schedule for any loan.",
    inputs: [
      { id: "amount", label: "Loan Amount ($)", type: "number", default: 25000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 8 },
      { id: "months", label: "Repayment Term (Months)", type: "number", default: 60 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      const n = v.months;
      const pmt = r === 0 ? v.amount / n : (v.amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = pmt * n;
      const interest = total - v.amount;
      const month6Balance = v.amount * Math.pow(1 + r, 6) - pmt * (Math.pow(1 + r, 6) - 1) / r;
      return `Monthly Repayment: $${pmt.toFixed(2)}\nTotal Repayable: $${total.toFixed(2)}\nTotal Interest: $${interest.toFixed(2)}\nBalance After 6 Months: $${month6Balance.toFixed(2)}`;
    }
  },

  "roi": {
    category: "finance",
    title: "ROI Calculator",
    description: "Calculate return on investment and annualized ROI.",
    inputs: [
      { id: "invested", label: "Amount Invested ($)", type: "number", default: 10000 },
      { id: "returned", label: "Final Value / Return ($)", type: "number", default: 14500 },
      { id: "years", label: "Holding Period (Years)", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const gain = v.returned - v.invested;
      const roi = (gain / v.invested) * 100;
      const annualROI = (Math.pow(v.returned / v.invested, 1 / v.years) - 1) * 100;
      return `Net Gain: $${gain.toLocaleString('en-US', {minimumFractionDigits: 2})}\nROI: ${roi.toFixed(2)}%\nAnnualized ROI: ${annualROI.toFixed(2)}%\nReturn Multiple: ${(v.returned / v.invested).toFixed(2)}x`;
    }
  },

  "savings": {
    category: "finance",
    title: "Savings Calculator",
    description: "Calculate future savings with regular deposits and compound interest.",
    inputs: [
      { id: "initial", label: "Initial Savings ($)", type: "number", default: 5000 },
      { id: "monthly", label: "Monthly Deposit ($)", type: "number", default: 300 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 4.5 },
      { id: "years", label: "Years to Save", type: "number", default: 10 }
    ],
    calculate: (v) => {
      const r = (v.rate / 100) / 12;
      const n = v.years * 12;
      const fvInitial = v.initial * Math.pow(1 + r, n);
      const fvDeposits = r === 0 ? v.monthly * n : v.monthly * (Math.pow(1 + r, n) - 1) / r;
      const total = fvInitial + fvDeposits;
      const totalDeposited = v.initial + v.monthly * n;
      const interest = total - totalDeposited;
      return `Total Savings: $${total.toLocaleString('en-US', {minimumFractionDigits: 2})}\nTotal Deposited: $${totalDeposited.toLocaleString('en-US', {minimumFractionDigits: 2})}\nInterest Earned: $${interest.toLocaleString('en-US', {minimumFractionDigits: 2})}\nInterest as % of Total: ${(interest / total * 100).toFixed(1)}%`;
    }
  },

  "simple-interest": {
    category: "finance",
    title: "Simple Interest Calculator",
    description: "Calculate simple interest earned on a principal amount.",
    inputs: [
      { id: "principal", label: "Principal ($)", type: "number", default: 10000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 5 },
      { id: "years", label: "Time (Years)", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const interest = v.principal * (v.rate / 100) * v.years;
      const total = v.principal + interest;
      const monthly = interest / (v.years * 12);
      return `Simple Interest: $${interest.toFixed(2)}\nTotal Amount: $${total.toFixed(2)}\nMonthly Interest: $${monthly.toFixed(2)}\nEffective Rate: ${((interest / v.principal) * 100).toFixed(2)}% total`;
    }
  },

  "vat": {
    category: "finance",
    title: "VAT Calculator",
    description: "Add or remove VAT from a price.",
    inputs: [
      { id: "amount", label: "Amount ($)", type: "number", default: 100 },
      { id: "rate", label: "VAT Rate (%)", type: "number", default: 20 }
    ],
    calculate: (v) => {
      const vatAmount = v.amount * (v.rate / 100);
      const priceWithVAT = v.amount + vatAmount;
      const priceExVAT = v.amount / (1 + v.rate / 100);
      const vatFromGross = v.amount - priceExVAT;
      return `VAT Amount (on net): $${vatAmount.toFixed(2)}\nGross (incl. VAT): $${priceWithVAT.toFixed(2)}\n— OR, if $${v.amount.toFixed(2)} is GROSS —\nNet (excl. VAT): $${priceExVAT.toFixed(2)}\nVAT Portion: $${vatFromGross.toFixed(2)}`;
    }
  },

  // ── HEALTH: Missing calculators ───────────────────────────────────────────

  "anorexic-bmi": {
    category: "health",
    title: "Anorexic BMI Calculator",
    description: "BMI assessment with severe underweight classification guidance.",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 40 },
      { id: "height", label: "Height (cm)", type: "number", default: 165 }
    ],
    calculate: (v) => {
      const h = v.height / 100;
      const bmi = v.weight / (h * h);
      let status = "";
      if (bmi < 15) status = "Severely Underweight (Anorexic range)";
      else if (bmi < 17.5) status = "Very Severely Underweight";
      else if (bmi < 18.5) status = "Underweight";
      else if (bmi < 25) status = "Normal weight";
      else status = "Overweight";
      const minWeight = 18.5 * h * h;
      return `BMI: ${bmi.toFixed(1)}\nStatus: ${status}\nHealthy weight for your height: ${minWeight.toFixed(1)}–${(25 * h * h).toFixed(1)} kg\n⚠ If BMI < 18.5, please consult a healthcare professional.`;
    }
  },

  "bac": {
    category: "health",
    title: "BAC Calculator",
    description: "Estimate Blood Alcohol Content based on drinks, weight, and time.",
    inputs: [
      { id: "drinks", label: "Number of Drinks (12oz beer / 5oz wine / 1.5oz spirit)", type: "number", default: 3 },
      { id: "weight", label: "Body Weight (kg)", type: "number", default: 75 },
      { id: "gender", label: "Gender (1=Male, 0=Female)", type: "number", default: 1 },
      { id: "hours", label: "Hours Drinking", type: "number", default: 2 }
    ],
    calculate: (v) => {
      const r = v.gender === 1 ? 0.73 : 0.66; // Widmark factor
      const alcohol = v.drinks * 14; // grams per standard drink
      const bac = (alcohol / (v.weight * 1000 * r)) * 100 - (0.015 * v.hours);
      const bacFinal = Math.max(0, bac);
      let status = "";
      if (bacFinal < 0.03) status = "Sober";
      else if (bacFinal < 0.06) status = "Mild euphoria";
      else if (bacFinal < 0.1) status = "Legal limit threshold";
      else if (bacFinal < 0.15) status = "Impaired";
      else status = "Dangerously Impaired";
      const hoursToSober = bacFinal / 0.015;
      return `Estimated BAC: ${bacFinal.toFixed(3)}%\nStatus: ${status}\nHours to Sober: ~${hoursToSober.toFixed(1)} hrs\n⚠ Never drink and drive. Legal limit is typically 0.08%.`;
    }
  },

  "body-surface-area": {
    category: "health",
    title: "Body Surface Area Calculator",
    description: "Calculate Body Surface Area using DuBois and Mosteller formulas.",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "height", label: "Height (cm)", type: "number", default: 170 }
    ],
    calculate: (v) => {
      const dubois = 0.007184 * Math.pow(v.weight, 0.425) * Math.pow(v.height, 0.725);
      const mosteller = Math.sqrt((v.height * v.weight) / 3600);
      const haycock = 0.024265 * Math.pow(v.weight, 0.5378) * Math.pow(v.height, 0.3964);
      return `DuBois Formula: ${dubois.toFixed(3)} m²\nMosteller Formula: ${mosteller.toFixed(3)} m²\nHaycock Formula: ${haycock.toFixed(3)} m²\n(Average adult: ~1.7–1.9 m²)`;
    }
  },

  "body-type": {
    category: "health",
    title: "Body Type Calculator",
    description: "Determine your somatotype (ectomorph, mesomorph, endomorph) from measurements.",
    inputs: [
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "wrist", label: "Wrist Circumference (cm)", type: "number", default: 17 },
      { id: "shoulder", label: "Shoulder Width (cm)", type: "number", default: 44 },
      { id: "hip", label: "Hip Width (cm)", type: "number", default: 36 }
    ],
    calculate: (v) => {
      const frameRatio = v.height / v.wrist;
      const shoulderHip = v.shoulder / v.hip;
      let frame = frameRatio > 10.4 ? "Small frame (Ectomorph tendency)" : frameRatio > 9.6 ? "Medium frame (Mesomorph tendency)" : "Large frame (Endomorph tendency)";
      let type = "";
      if (frameRatio > 10.4) type = "Ectomorph – Naturally lean, fast metabolism";
      else if (frameRatio > 9.6 && shoulderHip > 1.18) type = "Mesomorph – Athletic, gains muscle easily";
      else type = "Endomorph – Gains weight easily, stockier build";
      return `Body Type: ${type}\nFrame Size: ${frame}\nHeight-to-Wrist Ratio: ${frameRatio.toFixed(2)}\nShoulder-to-Hip Ratio: ${shoulderHip.toFixed(2)}`;
    }
  },

  "calories-burned": {
    category: "health",
    title: "Calories Burned Calculator",
    description: "Calculate calories burned by activity type, duration, and body weight.",
    inputs: [
      { id: "weight", label: "Body Weight (kg)", type: "number", default: 70 },
      { id: "duration", label: "Duration (minutes)", type: "number", default: 45 },
      { id: "met", label: "MET Value (Walking=3.5, Running=9.8, Cycling=7.5, Swimming=8)", type: "number", default: 9.8 }
    ],
    calculate: (v) => {
      const calories = (v.met * v.weight * 3.5) / 200 * v.duration;
      const calPerMin = calories / v.duration;
      const calPerHour = calPerMin * 60;
      return `Calories Burned: ${Math.round(calories)} kcal\nRate: ${calPerMin.toFixed(1)} kcal/min\nPer Hour: ${Math.round(calPerHour)} kcal/hr\nMET Value Used: ${v.met}`;
    }
  },

  "carbohydrate": {
    category: "health",
    title: "Carbohydrate Calculator",
    description: "Calculate daily carbohydrate needs based on activity level and goals.",
    inputs: [
      { id: "weight", label: "Body Weight (kg)", type: "number", default: 75 },
      { id: "calories", label: "Daily Calorie Goal (kcal)", type: "number", default: 2200 },
      { id: "carb_pct", label: "Carb % of Diet (40–60%)", type: "number", default: 50 }
    ],
    calculate: (v) => {
      const carbCals = v.calories * (v.carb_pct / 100);
      const carbGrams = carbCals / 4;
      const perKg = carbGrams / v.weight;
      const sugar = carbGrams * 0.1;
      const fiber = carbGrams * 0.14;
      return `Daily Carbs: ${carbGrams.toFixed(0)} grams\nCarb Calories: ${carbCals.toFixed(0)} kcal\nPer kg of Body Weight: ${perKg.toFixed(1)} g/kg\nMax Added Sugar: ${sugar.toFixed(0)} g\nRecommended Fiber: ${fiber.toFixed(0)} g`;
    }
  },

  "conception": {
    category: "health",
    title: "Conception Calculator",
    description: "Estimate conception date from due date or last menstrual period.",
    inputs: [
      { id: "lmp_year", label: "Last Period Year", type: "number", default: new Date().getFullYear() },
      { id: "lmp_month", label: "Last Period Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "lmp_day", label: "Last Period Day", type: "number", default: 1 },
      { id: "cycle", label: "Cycle Length (Days)", type: "number", default: 28 }
    ],
    calculate: (v) => {
      const lmp = new Date(v.lmp_year, v.lmp_month - 1, v.lmp_day);
      const ovulation = new Date(lmp.getTime() + (v.cycle - 14) * 86400000);
      const conceptionStart = new Date(ovulation.getTime() - 5 * 86400000);
      const conceptionEnd = new Date(ovulation.getTime() + 1 * 86400000);
      const due = new Date(lmp.getTime() + 280 * 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
      return `Ovulation Date: ${fmt(ovulation)}\nFertile Window: ${fmt(conceptionStart)} – ${fmt(conceptionEnd)}\nEstimated Due Date: ${fmt(due)}\nPregnancy Length: ~280 days (40 weeks)`;
    }
  },

  "due-date": {
    category: "health",
    title: "Due Date Calculator",
    description: "Calculate estimated due date from last menstrual period or conception date.",
    inputs: [
      { id: "year", label: "Last Period Year", type: "number", default: new Date().getFullYear() },
      { id: "month", label: "Last Period Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "day", label: "Last Period Day", type: "number", default: 1 },
      { id: "cycle", label: "Cycle Length (Days)", type: "number", default: 28 }
    ],
    calculate: (v) => {
      const lmp = new Date(v.year, v.month - 1, v.day);
      const adjustment = v.cycle - 28;
      const due = new Date(lmp.getTime() + (280 + adjustment) * 86400000);
      const today = new Date();
      const weeksPregnant = Math.floor((today.getTime() - lmp.getTime()) / (7 * 86400000));
      const trimester = weeksPregnant < 14 ? "1st Trimester" : weeksPregnant < 28 ? "2nd Trimester" : "3rd Trimester";
      const daysLeft = Math.round((due.getTime() - today.getTime()) / 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
      return `Estimated Due Date: ${fmt(due)}\nCurrently: ${weeksPregnant} weeks pregnant\nTrimester: ${trimester}\nDays Remaining: ${Math.max(0, daysLeft)} days`;
    }
  },

  "fat-intake": {
    category: "health",
    title: "Fat Intake Calculator",
    description: "Calculate recommended daily fat intake based on calorie goals.",
    inputs: [
      { id: "calories", label: "Daily Calorie Goal (kcal)", type: "number", default: 2000 },
      { id: "fat_pct", label: "Fat % of Diet (20–35%)", type: "number", default: 30 }
    ],
    calculate: (v) => {
      const fatCals = v.calories * (v.fat_pct / 100);
      const totalFat = fatCals / 9;
      const saturated = totalFat * 0.33;
      const unsaturated = totalFat * 0.67;
      return `Total Daily Fat: ${totalFat.toFixed(0)} grams\nFat Calories: ${fatCals.toFixed(0)} kcal\nSaturated Fat Limit: ${saturated.toFixed(0)} g (< 10% of cals)\nUnsaturated Fat: ${unsaturated.toFixed(0)} g\nTrans Fat: < 2 g (minimize)`;
    }
  },

  "gfr": {
    category: "health",
    title: "GFR Calculator",
    description: "Estimate Glomerular Filtration Rate (eGFR) using CKD-EPI formula.",
    inputs: [
      { id: "creatinine", label: "Serum Creatinine (mg/dL)", type: "number", default: 1.0 },
      { id: "age", label: "Age (years)", type: "number", default: 45 },
      { id: "female", label: "Female? (1=Yes, 0=No)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const k = v.female === 1 ? 0.7 : 0.9;
      const alpha = v.female === 1 ? -0.241 : -0.302;
      const sex_factor = v.female === 1 ? 1.012 : 1.0;
      const ratio = v.creatinine / k;
      const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, v.age) * sex_factor;
      let stage = "";
      if (egfr >= 90) stage = "G1 – Normal or High";
      else if (egfr >= 60) stage = "G2 – Mildly Decreased";
      else if (egfr >= 45) stage = "G3a – Mildly to Moderately Decreased";
      else if (egfr >= 30) stage = "G3b – Moderately to Severely Decreased";
      else if (egfr >= 15) stage = "G4 – Severely Decreased";
      else stage = "G5 – Kidney Failure";
      return `eGFR: ${egfr.toFixed(1)} mL/min/1.73m²\nCKD Stage: ${stage}\n(Normal > 60 mL/min/1.73m²)`;
    }
  },

  "macro": {
    category: "health",
    title: "Macro Calculator",
    description: "Calculate daily macronutrient targets (protein, carbs, fat) for your goals.",
    inputs: [
      { id: "calories", label: "Daily Calorie Goal (kcal)", type: "number", default: 2200 },
      { id: "protein_pct", label: "Protein % (25–35%)", type: "number", default: 30 },
      { id: "carb_pct", label: "Carbs % (40–50%)", type: "number", default: 40 },
      { id: "fat_pct", label: "Fat % (25–35%)", type: "number", default: 30 }
    ],
    calculate: (v) => {
      const total = v.protein_pct + v.carb_pct + v.fat_pct;
      if (Math.abs(total - 100) > 0.5) return `Macros must sum to 100%. Current sum: ${total}%`;
      const protein = (v.calories * v.protein_pct / 100) / 4;
      const carbs = (v.calories * v.carb_pct / 100) / 4;
      const fat = (v.calories * v.fat_pct / 100) / 9;
      return `Protein: ${protein.toFixed(0)} g/day (${v.protein_pct}%)\nCarbohydrates: ${carbs.toFixed(0)} g/day (${v.carb_pct}%)\nFat: ${fat.toFixed(0)} g/day (${v.fat_pct}%)\nTotal Calories: ${v.calories} kcal`;
    }
  },

  "one-rep-max": {
    category: "health",
    title: "One Rep Max Calculator",
    description: "Estimate your 1RM for any lift using weight and reps performed.",
    inputs: [
      { id: "weight", label: "Weight Lifted (kg or lb)", type: "number", default: 100 },
      { id: "reps", label: "Reps Performed", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const brzycki = v.weight * (36 / (37 - v.reps));
      const epley = v.weight * (1 + v.reps / 30);
      const lander = (100 * v.weight) / (101.3 - 2.67123 * v.reps);
      const avg = (brzycki + epley + lander) / 3;
      return `Estimated 1RM:\n  Brzycki: ${brzycki.toFixed(1)}\n  Epley: ${epley.toFixed(1)}\n  Lander: ${lander.toFixed(1)}\n  Average: ${avg.toFixed(1)}\n\n70%: ${(avg * 0.7).toFixed(1)} | 80%: ${(avg * 0.8).toFixed(1)} | 90%: ${(avg * 0.9).toFixed(1)}`;
    }
  },

  "overweight": {
    category: "health",
    title: "Overweight Calculator",
    description: "Check if you are overweight and how much weight to lose for healthy BMI.",
    inputs: [
      { id: "weight", label: "Current Weight (kg)", type: "number", default: 90 },
      { id: "height", label: "Height (cm)", type: "number", default: 170 }
    ],
    calculate: (v) => {
      const h = v.height / 100;
      const bmi = v.weight / (h * h);
      const normalMax = 24.9 * h * h;
      const excessWeight = Math.max(0, v.weight - normalMax);
      let status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal Weight" : bmi < 30 ? "Overweight" : "Obese";
      return `BMI: ${bmi.toFixed(1)} – ${status}\nHealthy Weight Range: ${(18.5 * h * h).toFixed(1)}–${normalMax.toFixed(1)} kg\nExcess Weight: ${excessWeight.toFixed(1)} kg\nWeight Loss Goal: ${excessWeight > 0 ? excessWeight.toFixed(1) + ' kg' : 'None – you are in healthy range!'}`;
    }
  },

  "ovulation": {
    category: "health",
    title: "Ovulation Calculator",
    description: "Calculate ovulation date and fertility window from last menstrual period.",
    inputs: [
      { id: "year", label: "First Day of Last Period (Year)", type: "number", default: new Date().getFullYear() },
      { id: "month", label: "Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "day", label: "Day", type: "number", default: 1 },
      { id: "cycle", label: "Average Cycle Length (Days)", type: "number", default: 28 }
    ],
    calculate: (v) => {
      const lmp = new Date(v.year, v.month - 1, v.day);
      const ovulation = new Date(lmp.getTime() + (v.cycle - 14) * 86400000);
      const fertileStart = new Date(ovulation.getTime() - 5 * 86400000);
      const fertileEnd = new Date(ovulation.getTime() + 1 * 86400000);
      const nextPeriod = new Date(lmp.getTime() + v.cycle * 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
      return `Ovulation Day: ${fmt(ovulation)}\nFertile Window: ${fmt(fertileStart)} – ${fmt(fertileEnd)}\nNext Period: ${fmt(nextPeriod)}\nBest Conception Days: ${fmt(new Date(ovulation.getTime() - 2 * 86400000))} – ${fmt(ovulation)}`;
    }
  },

  "period": {
    category: "health",
    title: "Period Calculator",
    description: "Predict next period dates and track menstrual cycle.",
    inputs: [
      { id: "year", label: "Last Period Start (Year)", type: "number", default: new Date().getFullYear() },
      { id: "month", label: "Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "day", label: "Day", type: "number", default: 1 },
      { id: "cycle", label: "Cycle Length (Days)", type: "number", default: 28 },
      { id: "duration", label: "Period Duration (Days)", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const last = new Date(v.year, v.month - 1, v.day);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
      const results = [];
      for (let i = 1; i <= 3; i++) {
        const start = new Date(last.getTime() + v.cycle * i * 86400000);
        const end = new Date(start.getTime() + (v.duration - 1) * 86400000);
        results.push(`Period ${i}: ${fmt(start)} – ${fmt(end)}`);
      }
      const today = new Date();
      const daysUntil = Math.round((new Date(last.getTime() + v.cycle * 86400000).getTime() - today.getTime()) / 86400000);
      return `${results.join('\n')}\nDays Until Next Period: ${Math.max(0, daysUntil)}\nAnnual Periods: ~${(365 / v.cycle).toFixed(1)}`;
    }
  },

  "pregnancy": {
    category: "health",
    title: "Pregnancy Calculator",
    description: "Track pregnancy week, trimester, and milestone dates.",
    inputs: [
      { id: "year", label: "Last Menstrual Period (Year)", type: "number", default: new Date().getFullYear() },
      { id: "month", label: "Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "day", label: "Day", type: "number", default: 1 }
    ],
    calculate: (v) => {
      const lmp = new Date(v.year, v.month - 1, v.day);
      const due = new Date(lmp.getTime() + 280 * 86400000);
      const today = new Date();
      const daysPregnant = Math.floor((today.getTime() - lmp.getTime()) / 86400000);
      const weeks = Math.floor(daysPregnant / 7);
      const days = daysPregnant % 7;
      const trimester = weeks < 14 ? "1st" : weeks < 28 ? "2nd" : "3rd";
      const t2 = new Date(lmp.getTime() + 97 * 86400000);
      const t3 = new Date(lmp.getTime() + 195 * 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
      return `Current: ${weeks} weeks, ${days} days\nTrimester: ${trimester}\nEstimated Due Date: ${fmt(due)}\n2nd Trimester Starts: ${fmt(t2)}\n3rd Trimester Starts: ${fmt(t3)}\nDays Until Due: ${Math.max(0, Math.round((due.getTime() - today.getTime()) / 86400000))}`;
    }
  },

  "pregnancy-conception": {
    category: "health",
    title: "Pregnancy Conception Calculator",
    description: "Estimate conception date from due date.",
    inputs: [
      { id: "due_year", label: "Due Date Year", type: "number", default: new Date().getFullYear() + 1 },
      { id: "due_month", label: "Due Date Month (1–12)", type: "number", default: 6 },
      { id: "due_day", label: "Due Date Day", type: "number", default: 1 }
    ],
    calculate: (v) => {
      const due = new Date(v.due_year, v.due_month - 1, v.due_day);
      const lmp = new Date(due.getTime() - 280 * 86400000);
      const conception = new Date(due.getTime() - 266 * 86400000);
      const fertileStart = new Date(conception.getTime() - 5 * 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
      return `Estimated Conception: ${fmt(conception)}\nFertile Window Start: ${fmt(fertileStart)}\nLast Menstrual Period: ${fmt(lmp)}\nDue Date: ${fmt(due)}\nPregnancy Duration: 40 weeks (280 days)`;
    }
  },

  "pregnancy-weight-gain": {
    category: "health",
    title: "Pregnancy Weight Gain Calculator",
    description: "Calculate recommended pregnancy weight gain based on pre-pregnancy BMI.",
    inputs: [
      { id: "weight", label: "Pre-pregnancy Weight (kg)", type: "number", default: 65 },
      { id: "height", label: "Height (cm)", type: "number", default: 165 },
      { id: "week", label: "Current Week of Pregnancy", type: "number", default: 20 }
    ],
    calculate: (v) => {
      const h = v.height / 100;
      const bmi = v.weight / (h * h);
      let minGain: number, maxGain: number, category: string;
      if (bmi < 18.5) { minGain = 12.7; maxGain = 18.1; category = "Underweight"; }
      else if (bmi < 25) { minGain = 11.3; maxGain = 15.9; category = "Normal weight"; }
      else if (bmi < 30) { minGain = 6.8; maxGain = 11.3; category = "Overweight"; }
      else { minGain = 5; maxGain = 9.1; category = "Obese"; }
      // Expected gain by current week (2nd/3rd tri: ~0.45 kg/wk)
      const expectedMin = v.week <= 13 ? 0.9 : 0.9 + (v.week - 13) * (minGain * 0.85 / 27);
      const expectedMax = v.week <= 13 ? 1.8 : 1.8 + (v.week - 13) * (maxGain * 0.85 / 27);
      return `Pre-pregnancy BMI: ${bmi.toFixed(1)} (${category})\nRecommended Total Gain: ${minGain}–${maxGain} kg\nExpected by Week ${v.week}: ${expectedMin.toFixed(1)}–${expectedMax.toFixed(1)} kg\nRemaining Recommended: ${Math.max(0, minGain - expectedMin).toFixed(1)}–${Math.max(0, maxGain - expectedMax).toFixed(1)} kg`;
    }
  },

  "protein": {
    category: "health",
    title: "Protein Calculator",
    description: "Calculate daily protein requirements based on weight, activity, and goals.",
    inputs: [
      { id: "weight", label: "Body Weight (kg)", type: "number", default: 75 },
      { id: "activity", label: "Activity Level (1=Sedentary, 2=Active, 3=Athlete, 4=Bodybuilder)", type: "number", default: 2 }
    ],
    calculate: (v) => {
      const multipliers: Record<number, [number, number, string]> = {
        1: [0.8, 1.0, "Sedentary"],
        2: [1.2, 1.6, "Active"],
        3: [1.6, 2.0, "Athlete"],
        4: [2.0, 2.4, "Bodybuilder/Heavy training"]
      };
      const [min, max, label] = multipliers[v.activity] || multipliers[2];
      const minProtein = v.weight * min;
      const maxProtein = v.weight * max;
      const calsFromProtein = ((minProtein + maxProtein) / 2) * 4;
      return `Activity: ${label}\nProtein Range: ${minProtein.toFixed(0)}–${maxProtein.toFixed(0)} g/day\nPer kg: ${min}–${max} g/kg\nCalories from Protein: ~${calsFromProtein.toFixed(0)} kcal/day`;
    }
  },

  "target-heart-rate": {
    category: "health",
    title: "Target Heart Rate Calculator",
    description: "Calculate target heart rate zones for different exercise intensities.",
    inputs: [
      { id: "age", label: "Age (years)", type: "number", default: 35 },
      { id: "resting_hr", label: "Resting Heart Rate (bpm)", type: "number", default: 65 }
    ],
    calculate: (v) => {
      const maxHR = 220 - v.age;
      const hrReserve = maxHR - v.resting_hr;
      const z1Min = Math.round(v.resting_hr + hrReserve * 0.50);
      const z1Max = Math.round(v.resting_hr + hrReserve * 0.60);
      const z2Max = Math.round(v.resting_hr + hrReserve * 0.70);
      const z3Max = Math.round(v.resting_hr + hrReserve * 0.80);
      const z4Max = Math.round(v.resting_hr + hrReserve * 0.90);
      return `Max Heart Rate: ${maxHR} bpm\nHeart Rate Reserve: ${hrReserve} bpm\n\nZone 1 (Warm-up): ${z1Min}–${z1Max} bpm\nZone 2 (Fat Burn): ${z1Max}–${z2Max} bpm\nZone 3 (Aerobic): ${z2Max}–${z3Max} bpm\nZone 4 (Anaerobic): ${z3Max}–${z4Max} bpm\nZone 5 (Max): ${z4Max}+ bpm`;
    }
  },

  "tdee": {
    category: "health",
    title: "TDEE Calculator",
    description: "Calculate Total Daily Energy Expenditure based on BMR and activity level.",
    inputs: [
      { id: "weight", label: "Weight (kg)", type: "number", default: 75 },
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "age", label: "Age (years)", type: "number", default: 30 },
      { id: "gender", label: "Gender (1=Male, 0=Female)", type: "number", default: 1 },
      { id: "activity", label: "Activity (1=Sedentary, 2=Light, 3=Moderate, 4=Active, 5=Very Active)", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const bmr = v.gender === 1
        ? 10 * v.weight + 6.25 * v.height - 5 * v.age + 5
        : 10 * v.weight + 6.25 * v.height - 5 * v.age - 161;
      const factors: Record<number, [number, string]> = {
        1: [1.2, "Sedentary"], 2: [1.375, "Light Exercise"], 3: [1.55, "Moderate Exercise"],
        4: [1.725, "Active"], 5: [1.9, "Very Active"]
      };
      const [factor, label] = factors[v.activity] || factors[3];
      const tdee = bmr * factor;
      return `BMR: ${bmr.toFixed(0)} kcal/day\nActivity: ${label}\nTDEE: ${tdee.toFixed(0)} kcal/day\nWeight Loss (−500 kcal): ${(tdee - 500).toFixed(0)} kcal\nWeight Gain (+300 kcal): ${(tdee + 300).toFixed(0)} kcal`;
    }
  },

  "weight-watcher-points": {
    category: "health",
    title: "Weight Watcher Points Calculator",
    description: "Estimate WW PersonalPoints based on food nutritional content.",
    inputs: [
      { id: "calories", label: "Calories (kcal)", type: "number", default: 300 },
      { id: "saturated_fat", label: "Saturated Fat (g)", type: "number", default: 5 },
      { id: "sugar", label: "Sugar (g)", type: "number", default: 12 },
      { id: "protein", label: "Protein (g)", type: "number", default: 10 },
      { id: "fiber", label: "Dietary Fiber (g)", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const points = Math.max(0, Math.round(
        (v.calories / 33) + (v.saturated_fat / 9) + (v.sugar / 10) - (v.protein / 10) - (v.fiber / 14)
      ));
      return `Estimated WW Points: ${points}\nCalories: ${v.calories} kcal\nSaturated Fat Impact: +${(v.saturated_fat / 9).toFixed(1)} pts\nSugar Impact: +${(v.sugar / 10).toFixed(1)} pts\nProtein Deduction: -${(v.protein / 10).toFixed(1)} pts\nFiber Deduction: -${(v.fiber / 14).toFixed(1)} pts`;
    }
  },

  // ── MATH: Missing calculators ─────────────────────────────────────────────

  "average": {
    category: "math",
    title: "Average Calculator",
    description: "Calculate mean, weighted average, and moving average.",
    inputs: [
      { id: "n1", label: "Number 1", type: "number", default: 10 },
      { id: "n2", label: "Number 2", type: "number", default: 20 },
      { id: "n3", label: "Number 3", type: "number", default: 30 },
      { id: "n4", label: "Number 4", type: "number", default: 40 },
      { id: "n5", label: "Number 5", type: "number", default: 50 }
    ],
    calculate: (v) => {
      const nums = [v.n1, v.n2, v.n3, v.n4, v.n5];
      const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
      const sorted = [...nums].sort((a, b) => a - b);
      const median = sorted[2];
      const min = sorted[0];
      const max = sorted[4];
      const range = max - min;
      return `Mean (Average): ${mean.toFixed(4)}\nMedian: ${median}\nMin: ${min} | Max: ${max}\nRange: ${range}\nSum: ${nums.reduce((a, b) => a + b, 0)}`;
    }
  },

  "big-number": {
    category: "math",
    title: "Big Number Calculator",
    description: "Perform arithmetic on very large numbers (factorial, power).",
    inputs: [
      { id: "a", label: "Number A", type: "number", default: 100 },
      { id: "b", label: "Number B (exponent or factorial input)", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const power = Math.pow(v.a, v.b);
      const log = Math.log10(v.a) * v.b;
      // Stirling's approximation for large factorial
      const factApprox = v.a <= 20 
        ? [...Array(Math.floor(v.a))].reduce((f, _, i) => f * (i + 1), 1)
        : NaN;
      const factStr = isNaN(factApprox) ? `~10^${(v.a * Math.log10(v.a) - v.a * Math.LOG10E).toFixed(1)}` : factApprox.toString();
      return `A^B = ${v.a}^${v.b} = ${power.toLocaleString()}\nlog₁₀(A^B) ≈ ${log.toFixed(4)}\n${v.a}! ≈ ${factStr}\nA × B = ${(v.a * v.b).toLocaleString()}\nA ÷ B = ${(v.a / v.b).toFixed(6)}`;
    }
  },

  "circle": {
    category: "math",
    title: "Circle Calculator",
    description: "Calculate area, circumference, diameter, and arc length of a circle.",
    inputs: [
      { id: "radius", label: "Radius", type: "number", default: 5 }
    ],
    calculate: (v) => {
      const r = v.radius;
      const area = Math.PI * r * r;
      const circumference = 2 * Math.PI * r;
      const diameter = 2 * r;
      const arcLength = (v.radius * Math.PI) / 2;
      return `Area: ${area.toFixed(4)} units²\nCircumference: ${circumference.toFixed(4)} units\nDiameter: ${diameter} units\nQuarter Arc Length: ${arcLength.toFixed(4)} units`;
    }
  },

  "common-factor": {
    category: "math",
    title: "Common Factor Calculator",
    description: "Find all common factors of two numbers.",
    inputs: [
      { id: "a", label: "Number A", type: "number", default: 36 },
      { id: "b", label: "Number B", type: "number", default: 48 }
    ],
    calculate: (v) => {
      const a = Math.abs(Math.floor(v.a));
      const b = Math.abs(Math.floor(v.b));
      const gcdFn = (x: number, y: number): number => y === 0 ? x : gcdFn(y, x % y);
      const gcd = gcdFn(a, b);
      const lcm = (a * b) / gcd;
      const factors = [];
      for (let i = 1; i <= gcd; i++) {
        if (gcd % i === 0) factors.push(i);
      }
      return `GCD: ${gcd}\nLCM: ${lcm}\nCommon Factors: ${factors.join(', ')}\nFactors of ${a}: ${[...Array(a)].map((_,i)=>i+1).filter(i=>a%i===0).join(', ')}\nFactors of ${b}: ${[...Array(b)].map((_,i)=>i+1).filter(i=>b%i===0).join(', ')}`;
    }
  },

  "factor": {
    category: "math",
    title: "Factor Calculator",
    description: "Find all factors and prime factors of a number.",
    inputs: [
      { id: "n", label: "Number", type: "number", default: 60 }
    ],
    calculate: (v) => {
      const n = Math.abs(Math.floor(v.n));
      const factors = [];
      for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
          factors.push(i);
          if (i !== n / i) factors.push(n / i);
        }
      }
      factors.sort((a, b) => a - b);
      // Prime factorization
      let temp = n;
      const primeFactors: number[] = [];
      for (let p = 2; p * p <= temp; p++) {
        while (temp % p === 0) { primeFactors.push(p); temp /= p; }
      }
      if (temp > 1) primeFactors.push(temp);
      return `Factors of ${n}: ${factors.join(', ')}\nNumber of Factors: ${factors.length}\nPrime Factorization: ${primeFactors.join(' × ')}\nPerfect Square: ${Math.sqrt(n) % 1 === 0 ? 'Yes' : 'No'}\nPrime: ${factors.length === 2 ? 'Yes' : 'No'}`;
    }
  },

  "gcf": {
    category: "math",
    title: "Greatest Common Factor Calculator",
    description: "Find the GCF/GCD of two or more numbers using Euclidean algorithm.",
    inputs: [
      { id: "a", label: "Number A", type: "number", default: 48 },
      { id: "b", label: "Number B", type: "number", default: 18 },
      { id: "c", label: "Number C (0 to skip)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const gcdFn = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcdFn(y, x % y);
      let gcd = gcdFn(Math.floor(v.a), Math.floor(v.b));
      if (v.c !== 0) gcd = gcdFn(gcd, Math.floor(v.c));
      const lcm12 = (Math.abs(v.a) * Math.abs(v.b)) / gcdFn(Math.floor(v.a), Math.floor(v.b));
      return `GCF (GCD): ${gcd}\nLCM of A & B: ${lcm12}\nA ÷ GCF = ${Math.floor(v.a / gcd)}\nB ÷ GCF = ${Math.floor(v.b / gcd)}\n${v.c ? 'C ÷ GCF = ' + Math.floor(v.c / gcd) : ''}`;
    }
  },

  "half-life": {
    category: "math",
    title: "Half-Life Calculator",
    description: "Calculate radioactive decay, half-life, and remaining quantity.",
    inputs: [
      { id: "initial", label: "Initial Quantity", type: "number", default: 1000 },
      { id: "halflife", label: "Half-Life (any time unit)", type: "number", default: 5730 },
      { id: "elapsed", label: "Elapsed Time (same unit)", type: "number", default: 11460 }
    ],
    calculate: (v) => {
      const decayConst = Math.LN2 / v.halflife;
      const remaining = v.initial * Math.exp(-decayConst * v.elapsed);
      const decayed = v.initial - remaining;
      const pctRemaining = (remaining / v.initial) * 100;
      const halfLives = v.elapsed / v.halflife;
      return `Remaining Quantity: ${remaining.toFixed(4)}\nDecayed Amount: ${decayed.toFixed(4)}\nPercent Remaining: ${pctRemaining.toFixed(4)}%\nNumber of Half-Lives: ${halfLives.toFixed(2)}\nDecay Constant (λ): ${decayConst.toExponential(4)}`;
    }
  },

  "lcm": {
    category: "math",
    title: "Least Common Multiple Calculator",
    description: "Calculate the LCM of two or three numbers.",
    inputs: [
      { id: "a", label: "Number A", type: "number", default: 4 },
      { id: "b", label: "Number B", type: "number", default: 6 },
      { id: "c", label: "Number C (0 to skip)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const gcdFn = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcdFn(y, x % y);
      const lcmFn = (x: number, y: number) => Math.abs(x * y) / gcdFn(x, y);
      const a = Math.floor(v.a), b = Math.floor(v.b), c = Math.floor(v.c);
      let lcm = lcmFn(a, b);
      if (c !== 0) lcm = lcmFn(lcm, c);
      const gcd = gcdFn(a, b);
      return `LCM(${a}, ${b}${c !== 0 ? ', ' + c : ''}): ${lcm}\nGCD(${a}, ${b}): ${gcd}\nA × B = ${a * b}\nA × B / GCD = LCM = ${lcm}`;
    }
  },

  "log": {
    category: "math",
    title: "Log Calculator",
    description: "Calculate logarithms in any base — natural, base-10, and custom.",
    inputs: [
      { id: "value", label: "Value (x)", type: "number", default: 100 },
      { id: "base", label: "Base (e.g. 10, 2, e=2.718)", type: "number", default: 10 }
    ],
    calculate: (v) => {
      if (v.value <= 0) return "Logarithm undefined for x ≤ 0";
      const logBase = Math.log(v.value) / Math.log(v.base);
      const ln = Math.log(v.value);
      const log10 = Math.log10(v.value);
      const log2 = Math.log2(v.value);
      return `log${v.base}(${v.value}) = ${logBase.toFixed(6)}\nln(${v.value}) = ${ln.toFixed(6)}\nlog₁₀(${v.value}) = ${log10.toFixed(6)}\nlog₂(${v.value}) = ${log2.toFixed(6)}`;
    }
  },

  "long-division": {
    category: "math",
    title: "Long Division Calculator",
    description: "Perform long division and show quotient, remainder, and decimal result.",
    inputs: [
      { id: "dividend", label: "Dividend (numerator)", type: "number", default: 437 },
      { id: "divisor", label: "Divisor (denominator)", type: "number", default: 7 }
    ],
    calculate: (v) => {
      if (v.divisor === 0) return "Division by zero is undefined.";
      const dividend = Math.floor(v.dividend);
      const divisor = Math.floor(v.divisor);
      const quotient = Math.floor(dividend / divisor);
      const remainder = dividend % divisor;
      const decimal = v.dividend / v.divisor;
      const gcdFn = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcdFn(y, x % y);
      const g = gcdFn(dividend, divisor);
      return `${dividend} ÷ ${divisor} = ${quotient} remainder ${remainder}\nDecimal: ${decimal.toFixed(6)}\nFraction: ${dividend / g}/${divisor / g}\nVerification: ${divisor} × ${quotient} + ${remainder} = ${divisor * quotient + remainder}`;
    }
  },

  "matrix": {
    category: "math",
    title: "Matrix Calculator",
    description: "Perform 2×2 matrix operations: determinant, trace, inverse.",
    inputs: [
      { id: "a", label: "Matrix A [0,0]", type: "number", default: 2 },
      { id: "b", label: "Matrix A [0,1]", type: "number", default: 3 },
      { id: "c", label: "Matrix A [1,0]", type: "number", default: 1 },
      { id: "d", label: "Matrix A [1,1]", type: "number", default: 4 }
    ],
    calculate: (v) => {
      const det = v.a * v.d - v.b * v.c;
      const trace = v.a + v.d;
      const hasinv = det !== 0;
      const inv = hasinv ? `[${(v.d / det).toFixed(3)}, ${(-v.b / det).toFixed(3)}; ${(-v.c / det).toFixed(3)}, ${(v.a / det).toFixed(3)}]` : "No inverse (det=0)";
      const eigenDisc = Math.pow(v.a - v.d, 2) + 4 * v.b * v.c;
      const e1 = eigenDisc >= 0 ? ((trace + Math.sqrt(eigenDisc)) / 2).toFixed(4) : "complex";
      const e2 = eigenDisc >= 0 ? ((trace - Math.sqrt(eigenDisc)) / 2).toFixed(4) : "complex";
      return `Matrix: [${v.a}, ${v.b}; ${v.c}, ${v.d}]\nDeterminant: ${det}\nTrace: ${trace}\nInverse: ${inv}\nEigenvalues: λ₁=${e1}, λ₂=${e2}`;
    }
  },

  "p-value": {
    category: "math",
    title: "P-value Calculator",
    description: "Calculate p-value from z-score for hypothesis testing.",
    inputs: [
      { id: "z", label: "Z-Score (test statistic)", type: "number", default: 1.96 },
      { id: "tails", label: "Tails (1 = one-tailed, 2 = two-tailed)", type: "number", default: 2 }
    ],
    calculate: (v) => {
      // Normal CDF approximation
      const normCDF = (z: number) => {
        const t = 1 / (1 + 0.2316419 * Math.abs(z));
        const poly = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
        const pdf = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
        const cdf = 1 - pdf * poly;
        return z >= 0 ? cdf : 1 - cdf;
      };
      const oneTailed = 1 - normCDF(Math.abs(v.z));
      const twoTailed = 2 * oneTailed;
      const pVal = v.tails === 1 ? oneTailed : twoTailed;
      const sig = pVal < 0.001 ? "***" : pVal < 0.01 ? "**" : pVal < 0.05 ? "*" : "ns";
      return `P-value: ${pVal.toFixed(4)}\nOne-tailed p: ${oneTailed.toFixed(4)}\nTwo-tailed p: ${twoTailed.toFixed(4)}\nSignificance: ${sig}\nResult at α=0.05: ${pVal < 0.05 ? 'Reject H₀ (Significant)' : 'Fail to Reject H₀ (Not Significant)'}`;
    }
  },

  "prime-factorization": {
    category: "math",
    title: "Prime Factorization Calculator",
    description: "Find the prime factorization of any positive integer.",
    inputs: [
      { id: "n", label: "Number", type: "number", default: 360 }
    ],
    calculate: (v) => {
      let n = Math.abs(Math.floor(v.n));
      const primes: number[] = [];
      const counts: Record<number, number> = {};
      for (let p = 2; p * p <= n; p++) {
        while (n % p === 0) {
          primes.push(p);
          counts[p] = (counts[p] || 0) + 1;
          n /= p;
        }
      }
      if (n > 1) { primes.push(n); counts[n] = (counts[n] || 0) + 1; }
      const uniquePrimes = Object.keys(counts).map(Number);
      const factorStr = uniquePrimes.map(p => counts[p] > 1 ? `${p}^${counts[p]}` : `${p}`).join(' × ');
      const numDivisors = uniquePrimes.reduce((acc, p) => acc * (counts[p] + 1), 1);
      return `Prime Factorization: ${factorStr}\nPrime Factors: ${uniquePrimes.join(', ')}\nNumber of Divisors: ${numDivisors}\nLargest Prime Factor: ${Math.max(...uniquePrimes)}`;
    }
  },

  "pythagorean": {
    category: "math",
    title: "Pythagorean Theorem Calculator",
    description: "Calculate hypotenuse or any side of a right triangle using a² + b² = c².",
    inputs: [
      { id: "a", label: "Side A", type: "number", default: 3 },
      { id: "b", label: "Side B", type: "number", default: 4 }
    ],
    calculate: (v) => {
      const c = Math.sqrt(v.a * v.a + v.b * v.b);
      const area = 0.5 * v.a * v.b;
      const perimeter = v.a + v.b + c;
      const angA = Math.atan(v.a / v.b) * 180 / Math.PI;
      const angB = Math.atan(v.b / v.a) * 180 / Math.PI;
      return `Hypotenuse (c): ${c.toFixed(4)}\nArea: ${area.toFixed(4)}\nPerimeter: ${perimeter.toFixed(4)}\nAngle A: ${angA.toFixed(2)}°\nAngle B: ${angB.toFixed(2)}°\na² + b² = c²: ${v.a}² + ${v.b}² = ${(v.a*v.a + v.b*v.b).toFixed(1)} ✓`;
    }
  },

  "quadratic": {
    category: "math",
    title: "Quadratic Formula Calculator",
    description: "Solve ax² + bx + c = 0 using the quadratic formula.",
    inputs: [
      { id: "a", label: "Coefficient a", type: "number", default: 1 },
      { id: "b", label: "Coefficient b", type: "number", default: -5 },
      { id: "c", label: "Coefficient c", type: "number", default: 6 }
    ],
    calculate: (v) => {
      if (v.a === 0) return "Not quadratic (a ≠ 0 required). Linear solution: x = " + (-v.c / v.b).toFixed(4);
      const disc = v.b * v.b - 4 * v.a * v.c;
      const vertex_x = -v.b / (2 * v.a);
      const vertex_y = v.a * vertex_x * vertex_x + v.b * vertex_x + v.c;
      if (disc < 0) {
        const realPart = (-v.b / (2 * v.a)).toFixed(4);
        const imagPart = (Math.sqrt(-disc) / (2 * v.a)).toFixed(4);
        return `Discriminant: ${disc} (Negative)\nNo Real Roots\nComplex Roots: ${realPart} ± ${imagPart}i\nVertex: (${vertex_x.toFixed(4)}, ${vertex_y.toFixed(4)})`;
      }
      const x1 = (-v.b + Math.sqrt(disc)) / (2 * v.a);
      const x2 = (-v.b - Math.sqrt(disc)) / (2 * v.a);
      return `Discriminant: ${disc.toFixed(4)}\nx₁ = ${x1.toFixed(6)}\nx₂ = ${x2.toFixed(6)}\nVertex: (${vertex_x.toFixed(4)}, ${vertex_y.toFixed(4)})\nSum of Roots: ${(x1 + x2).toFixed(4)}\nProduct of Roots: ${(x1 * x2).toFixed(4)}`;
    }
  },

  "ratio": {
    category: "math",
    title: "Ratio Calculator",
    description: "Simplify ratios, calculate missing values, and scale ratios.",
    inputs: [
      { id: "a", label: "Value A", type: "number", default: 4 },
      { id: "b", label: "Value B", type: "number", default: 6 },
      { id: "scale", label: "Scale Factor", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const gcdFn = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcdFn(y, x % y);
      const g = gcdFn(v.a, v.b);
      const simA = v.a / g;
      const simB = v.b / g;
      const fraction = v.a / v.b;
      return `Ratio: ${v.a} : ${v.b}\nSimplified: ${simA} : ${simB}\nAs Fraction: ${fraction.toFixed(6)}\nScaled ×${v.scale}: ${v.a * v.scale} : ${v.b * v.scale}\nPercentage A: ${(v.a / (v.a + v.b) * 100).toFixed(2)}%\nPercentage B: ${(v.b / (v.a + v.b) * 100).toFixed(2)}%`;
    }
  },

  "right-triangle": {
    category: "math",
    title: "Right Triangle Calculator",
    description: "Solve a right triangle from any two known sides or angles.",
    inputs: [
      { id: "a", label: "Side A (opposite)", type: "number", default: 3 },
      { id: "b", label: "Side B (adjacent)", type: "number", default: 4 }
    ],
    calculate: (v) => {
      const c = Math.sqrt(v.a * v.a + v.b * v.b);
      const angA = Math.atan2(v.a, v.b) * 180 / Math.PI;
      const angB = 90 - angA;
      const area = 0.5 * v.a * v.b;
      return `Hypotenuse (c): ${c.toFixed(4)}\nAngle A: ${angA.toFixed(4)}°\nAngle B: ${angB.toFixed(4)}°\nRight Angle C: 90°\nArea: ${area.toFixed(4)}\nPerimeter: ${(v.a + v.b + c).toFixed(4)}\nsin A = ${(v.a / c).toFixed(4)}, cos A = ${(v.b / c).toFixed(4)}, tan A = ${(v.a / v.b).toFixed(4)}`;
    }
  },

  "root": {
    category: "math",
    title: "Root Calculator",
    description: "Calculate square root, cube root, and nth root of any number.",
    inputs: [
      { id: "value", label: "Number", type: "number", default: 64 },
      { id: "n", label: "Root (e.g. 2=square, 3=cube)", type: "number", default: 2 }
    ],
    calculate: (v) => {
      const sqrt = Math.sqrt(v.value);
      const cbrt = Math.cbrt(v.value);
      const nthRoot = Math.pow(v.value, 1 / v.n);
      const isPerfect = Number.isInteger(sqrt);
      return `√${v.value} (Square Root): ${sqrt.toFixed(6)}\n∛${v.value} (Cube Root): ${cbrt.toFixed(6)}\n${v.n}√${v.value} (${v.n}th Root): ${nthRoot.toFixed(6)}\nPerfect Square: ${isPerfect ? 'Yes (' + sqrt + ')' : 'No'}`;
    }
  },

  "rounding": {
    category: "math",
    title: "Rounding Calculator",
    description: "Round a number to specified decimal places using different methods.",
    inputs: [
      { id: "value", label: "Number to Round", type: "number", default: 3.14159265 },
      { id: "places", label: "Decimal Places", type: "number", default: 2 }
    ],
    calculate: (v) => {
      const factor = Math.pow(10, v.places);
      const roundNormal = Math.round(v.value * factor) / factor;
      const roundUp = Math.ceil(v.value * factor) / factor;
      const roundDown = Math.floor(v.value * factor) / factor;
      const roundToNearest = parseFloat(v.value.toFixed(v.places));
      return `Standard Round: ${roundNormal.toFixed(v.places)}\nRound Up (Ceiling): ${roundUp.toFixed(v.places)}\nRound Down (Floor): ${roundDown.toFixed(v.places)}\nFixed Decimal: ${roundToNearest.toFixed(v.places)}\nOriginal: ${v.value}`;
    }
  },

  "scientific-notation": {
    category: "math",
    title: "Scientific Notation Calculator",
    description: "Convert numbers to/from scientific notation and perform operations.",
    inputs: [
      { id: "value", label: "Number", type: "number", default: 0.000045 },
      { id: "decimals", label: "Significant Figures", type: "number", default: 3 }
    ],
    calculate: (v) => {
      const exp = Math.floor(Math.log10(Math.abs(v.value)));
      const mantissa = v.value / Math.pow(10, exp);
      const sciNotation = `${mantissa.toFixed(v.decimals - 1)} × 10^${exp}`;
      const engExp = Math.floor(exp / 3) * 3;
      const engMantissa = v.value / Math.pow(10, engExp);
      return `Scientific Notation: ${v.value.toExponential(v.decimals - 1)}\nFormatted: ${sciNotation}\nEngineering Notation: ${engMantissa.toFixed(v.decimals - 1)} × 10^${engExp}\nDecimal: ${v.value}\nlog₁₀: ${Math.log10(Math.abs(v.value)).toFixed(6)}`;
    }
  },

  "surface-area": {
    category: "math",
    title: "Surface Area Calculator",
    description: "Calculate surface area of common 3D shapes.",
    inputs: [
      { id: "length", label: "Length (or Radius for Sphere/Cylinder)", type: "number", default: 5 },
      { id: "width", label: "Width (or Height for Cylinder)", type: "number", default: 3 },
      { id: "height", label: "Height (for Box/Pyramid)", type: "number", default: 4 }
    ],
    calculate: (v) => {
      const box = 2 * (v.length * v.width + v.width * v.height + v.height * v.length);
      const sphere = 4 * Math.PI * v.length * v.length;
      const cylinder = 2 * Math.PI * v.length * (v.length + v.width);
      const cone = Math.PI * v.length * (v.length + Math.sqrt(v.width * v.width + v.length * v.length));
      return `Box (L×W×H=${v.length}×${v.width}×${v.height}): ${box.toFixed(3)} units²\nSphere (r=${v.length}): ${sphere.toFixed(3)} units²\nCylinder (r=${v.length}, h=${v.width}): ${cylinder.toFixed(3)} units²\nCone (r=${v.length}, h=${v.width}): ${cone.toFixed(3)} units²`;
    }
  },

  // ── OTHER: Missing calculators ────────────────────────────────────────────

  "btu": {
    category: "other",
    title: "BTU Calculator",
    description: "Calculate BTU needed to heat or cool a room.",
    inputs: [
      { id: "length", label: "Room Length (ft)", type: "number", default: 15 },
      { id: "width", label: "Room Width (ft)", type: "number", default: 12 },
      { id: "height", label: "Ceiling Height (ft)", type: "number", default: 8 },
      { id: "exposure", label: "Exposure Factor (1=Shaded, 1.1=Normal, 1.2=Sunny)", type: "number", default: 1.1 }
    ],
    calculate: (v) => {
      const volume = v.length * v.width * v.height;
      const sqft = v.length * v.width;
      const btu = sqft * 25 * v.exposure;
      const tons = btu / 12000;
      const kw = btu * 0.000293071;
      return `Room Area: ${sqft} sq ft\nRoom Volume: ${volume} cu ft\nBTU Required: ${Math.round(btu).toLocaleString()} BTU/hr\nTons of AC: ${tons.toFixed(2)} tons\nkW Required: ${kw.toFixed(2)} kW\nRecommended Unit: ${btu < 6000 ? '6,000' : btu < 12000 ? '12,000' : btu < 18000 ? '18,000' : '24,000+'} BTU`;
    }
  },

  "day-counter": {
    category: "other",
    title: "Day Counter",
    description: "Count days between two dates or from today.",
    inputs: [
      { id: "year1", label: "Start Year", type: "number", default: new Date().getFullYear() },
      { id: "month1", label: "Start Month (1–12)", type: "number", default: 1 },
      { id: "day1", label: "Start Day", type: "number", default: 1 },
      { id: "year2", label: "End Year", type: "number", default: new Date().getFullYear() },
      { id: "month2", label: "End Month (1–12)", type: "number", default: 12 },
      { id: "day2", label: "End Day", type: "number", default: 31 }
    ],
    calculate: (v) => {
      const d1 = new Date(v.year1, v.month1 - 1, v.day1);
      const d2 = new Date(v.year2, v.month2 - 1, v.day2);
      const diffMs = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.round(diffMs / 86400000);
      const weeks = Math.floor(days / 7);
      const months = Math.abs((v.year2 - v.year1) * 12 + (v.month2 - v.month1));
      const years = Math.floor(days / 365.25);
      return `Total Days: ${days.toLocaleString()}\nWeeks: ${weeks} (${days % 7} days remaining)\nMonths: ~${months}\nYears: ~${years}\nBusiness Days: ~${Math.round(days * 5 / 7)}`;
    }
  },

  "day-of-week": {
    category: "other",
    title: "Day of the Week Calculator",
    description: "Find the day of the week for any date.",
    inputs: [
      { id: "year", label: "Year", type: "number", default: new Date().getFullYear() },
      { id: "month", label: "Month (1–12)", type: "number", default: new Date().getMonth() + 1 },
      { id: "day", label: "Day", type: "number", default: new Date().getDate() }
    ],
    calculate: (v) => {
      const date = new Date(v.year, v.month - 1, v.day);
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const dayName = days[date.getDay()];
      const dayOfYear = Math.floor((date.getTime() - new Date(v.year, 0, 0).getTime()) / 86400000);
      const weekOfYear = Math.ceil(dayOfYear / 7);
      const isLeap = (v.year % 4 === 0 && v.year % 100 !== 0) || v.year % 400 === 0;
      return `Date: ${months[v.month - 1]} ${v.day}, ${v.year}\nDay of Week: ${dayName}\nDay of Year: ${dayOfYear}\nWeek of Year: ${weekOfYear}\nLeap Year: ${isLeap ? 'Yes' : 'No'}`;
    }
  },

  "hours": {
    category: "other",
    title: "Hours Calculator",
    description: "Calculate hours and minutes between two times or total work hours.",
    inputs: [
      { id: "start_h", label: "Start Hour (0–23)", type: "number", default: 9 },
      { id: "start_m", label: "Start Minute (0–59)", type: "number", default: 0 },
      { id: "end_h", label: "End Hour (0–23)", type: "number", default: 17 },
      { id: "end_m", label: "End Minute (0–59)", type: "number", default: 30 }
    ],
    calculate: (v) => {
      const startMins = v.start_h * 60 + v.start_m;
      const endMins = v.end_h * 60 + v.end_m;
      const diff = endMins >= startMins ? endMins - startMins : (24 * 60) - startMins + endMins;
      const hours = Math.floor(diff / 60);
      const mins = diff % 60;
      const decimalHours = diff / 60;
      const weekTotal = decimalHours * 5;
      return `Duration: ${hours}h ${mins}m\nDecimal Hours: ${decimalHours.toFixed(2)} hrs\nWeekly Total (5 days): ${weekTotal.toFixed(2)} hrs\nMinutes: ${diff} min\nSeconds: ${diff * 60} sec`;
    }
  },

  "roofing": {
    category: "other",
    title: "Roofing Calculator",
    description: "Calculate roofing material needs, squares, and cost estimate.",
    inputs: [
      { id: "length", label: "Roof Length (ft)", type: "number", default: 40 },
      { id: "width", label: "Roof Width (ft)", type: "number", default: 30 },
      { id: "pitch", label: "Roof Pitch (rise:12, e.g. 4)", type: "number", default: 4 },
      { id: "cost_sq", label: "Cost per Square ($)", type: "number", default: 350 }
    ],
    calculate: (v) => {
      const flatArea = v.length * v.width;
      const pitchFactor = Math.sqrt(1 + Math.pow(v.pitch / 12, 2));
      const actualArea = flatArea * pitchFactor;
      const squares = actualArea / 100;
      const squaresWithWaste = squares * 1.15;
      const bundles = squaresWithWaste * 3;
      const cost = squaresWithWaste * v.cost_sq;
      return `Flat Area: ${flatArea.toFixed(0)} sq ft\nActual Roof Area: ${actualArea.toFixed(0)} sq ft\nRoofing Squares: ${squares.toFixed(2)}\nWith 15% Waste: ${squaresWithWaste.toFixed(2)} squares\nShingle Bundles: ${Math.ceil(bundles)} bundles\nEstimated Cost: $${cost.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    }
  },

  "square-footage": {
    category: "other",
    title: "Square Footage Calculator",
    description: "Calculate square footage for rooms and irregular spaces.",
    inputs: [
      { id: "length", label: "Length (ft)", type: "number", default: 15 },
      { id: "width", label: "Width (ft)", type: "number", default: 12 }
    ],
    calculate: (v) => {
      const sqft = v.length * v.width;
      const sqm = sqft * 0.0929;
      const sqyd = sqft / 9;
      const acres = sqft / 43560;
      return `Square Feet: ${sqft.toFixed(2)} sq ft\nSquare Meters: ${sqm.toFixed(2)} m²\nSquare Yards: ${sqyd.toFixed(2)} sq yd\nAcres: ${acres.toFixed(6)} acres\nPerimeter: ${(2 * (v.length + v.width)).toFixed(2)} ft`;
    }
  },

  "stair": {
    category: "other",
    title: "Stair Calculator",
    description: "Calculate stair dimensions: number of risers, tread depth, and stringer length.",
    inputs: [
      { id: "rise", label: "Total Rise (vertical height, inches)", type: "number", default: 108 },
      { id: "riser_height", label: "Riser Height (inches, 7–7.75 recommended)", type: "number", default: 7 },
      { id: "tread_depth", label: "Tread Depth (inches, 10–11 recommended)", type: "number", default: 10 }
    ],
    calculate: (v) => {
      const numRisers = Math.ceil(v.rise / v.riser_height);
      const actualRiserHeight = v.rise / numRisers;
      const numTreads = numRisers - 1;
      const totalRun = numTreads * v.tread_depth;
      const stringerLength = Math.sqrt(v.rise * v.rise + totalRun * totalRun);
      const stairAngle = Math.atan(v.rise / totalRun) * 180 / Math.PI;
      return `Number of Risers: ${numRisers}\nActual Riser Height: ${actualRiserHeight.toFixed(3)} inches\nNumber of Treads: ${numTreads}\nTotal Run: ${totalRun} inches (${(totalRun / 12).toFixed(2)} ft)\nStringer Length: ${stringerLength.toFixed(2)} inches\nStair Angle: ${stairAngle.toFixed(1)}°`;
    }
  },

  "tile": {
    category: "other",
    title: "Tile Calculator",
    description: "Calculate tiles needed for a floor or wall area.",
    inputs: [
      { id: "room_length", label: "Room/Area Length (ft)", type: "number", default: 12 },
      { id: "room_width", label: "Room/Area Width (ft)", type: "number", default: 10 },
      { id: "tile_length", label: "Tile Length (inches)", type: "number", default: 12 },
      { id: "tile_width", label: "Tile Width (inches)", type: "number", default: 12 },
      { id: "waste", label: "Waste % (5–10%)", type: "number", default: 10 }
    ],
    calculate: (v) => {
      const roomSqFt = v.room_length * v.room_width;
      const tileSqFt = (v.tile_length / 12) * (v.tile_width / 12);
      const tilesNeeded = Math.ceil(roomSqFt / tileSqFt);
      const withWaste = Math.ceil(tilesNeeded * (1 + v.waste / 100));
      const boxes = Math.ceil(withWaste / 12); // Assume 12 tiles/box
      return `Room Area: ${roomSqFt} sq ft\nTile Area: ${tileSqFt.toFixed(4)} sq ft\nTiles Needed: ${tilesNeeded}\nWith ${v.waste}% Waste: ${withWaste} tiles\nEstimated Boxes (12/box): ${boxes} boxes`;
    }
  },

  "time-card": {
    category: "other",
    title: "Time Card Calculator",
    description: "Calculate weekly work hours and overtime pay from a time card.",
    inputs: [
      { id: "mon", label: "Monday Hours", type: "number", default: 8 },
      { id: "tue", label: "Tuesday Hours", type: "number", default: 8 },
      { id: "wed", label: "Wednesday Hours", type: "number", default: 8 },
      { id: "thu", label: "Thursday Hours", type: "number", default: 8 },
      { id: "fri", label: "Friday Hours", type: "number", default: 8 },
      { id: "rate", label: "Hourly Rate ($)", type: "number", default: 20 }
    ],
    calculate: (v) => {
      const totalHours = v.mon + v.tue + v.wed + v.thu + v.fri;
      const regular = Math.min(totalHours, 40);
      const overtime = Math.max(0, totalHours - 40);
      const regularPay = regular * v.rate;
      const overtimePay = overtime * v.rate * 1.5;
      const totalPay = regularPay + overtimePay;
      return `Total Hours: ${totalHours.toFixed(2)}\nRegular Hours: ${regular.toFixed(2)}\nOvertime Hours: ${overtime.toFixed(2)}\nRegular Pay: $${regularPay.toFixed(2)}\nOvertime Pay (×1.5): $${overtimePay.toFixed(2)}\nTotal Weekly Pay: $${totalPay.toFixed(2)}`;
    }
  },

  "time-duration": {
    category: "other",
    title: "Time Duration Calculator",
    description: "Calculate the exact duration between two date-times.",
    inputs: [
      { id: "y1", label: "Start Year", type: "number", default: 2020 },
      { id: "m1", label: "Start Month", type: "number", default: 1 },
      { id: "d1", label: "Start Day", type: "number", default: 1 },
      { id: "y2", label: "End Year", type: "number", default: new Date().getFullYear() },
      { id: "m2", label: "End Month", type: "number", default: new Date().getMonth() + 1 },
      { id: "d2", label: "End Day", type: "number", default: new Date().getDate() }
    ],
    calculate: (v) => {
      const d1 = new Date(v.y1, v.m1 - 1, v.d1);
      const d2 = new Date(v.y2, v.m2 - 1, v.d2);
      const ms = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.floor(ms / 86400000);
      const years = Math.floor(days / 365.25);
      const months = Math.floor(days / 30.44);
      const weeks = Math.floor(days / 7);
      const hours = Math.floor(ms / 3600000);
      const minutes = Math.floor(ms / 60000);
      return `Duration:\n${years} years, ${Math.floor((days % 365.25))} days\n${months} months\n${weeks} weeks (${days % 7} days remaining)\n${hours.toLocaleString()} hours\n${minutes.toLocaleString()} minutes`;
    }
  },

  "time-zone": {
    category: "other",
    title: "Time Zone Calculator",
    description: "Convert time between major world time zones.",
    inputs: [
      { id: "hour", label: "Hour (0–23)", type: "number", default: 12 },
      { id: "minute", label: "Minute (0–59)", type: "number", default: 0 },
      { id: "utc_offset", label: "Your UTC Offset (e.g. -5 for EST, +5.5 for IST)", type: "number", default: 0 }
    ],
    calculate: (v) => {
      const utcMins = v.hour * 60 + v.minute - v.utc_offset * 60;
      const zones: [string, number][] = [
        ["UTC", 0], ["EST (New York)", -5], ["CST (Chicago)", -6], ["MST (Denver)", -7],
        ["PST (Los Angeles)", -8], ["GMT (London)", 0], ["CET (Paris)", 1],
        ["IST (Mumbai)", 5.5], ["CST (Beijing)", 8], ["JST (Tokyo)", 9], ["AEST (Sydney)", 10]
      ];
      const results = zones.map(([name, offset]) => {
        const localMins = ((utcMins + offset * 60) % 1440 + 1440) % 1440;
        const h = Math.floor(localMins / 60);
        const m = localMins % 60;
        const ampm = h < 12 ? 'AM' : 'PM';
        const h12 = h % 12 || 12;
        return `${name}: ${h12}:${String(m).padStart(2,'0')} ${ampm}`;
      });
      return results.join('\n');
    }
  },
};
