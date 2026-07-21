const fs = require('fs');

const unique = JSON.parse(fs.readFileSync('calculators_parsed.json', 'utf8'));

const topCalculators = {
  "currency": {
    inputs: `[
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
    ]`,
    calculate: `(values) => {
      return \`Calculating live rate...\`;
    }`
  },
  "sales-tax": {
    inputs: `[
      { id: "price", label: "Price Before Tax ($)", type: "number", default: 100 },
      { id: "rate", label: "Sales Tax Rate (%)", type: "number", default: 7.5 }
    ]`,
    calculate: `(values) => {
      const taxAmount = values.price * (values.rate / 100);
      const total = values.price + taxAmount;
      return \`Tax Amount: $\${taxAmount.toFixed(2)}\\nTotal Price: $\${total.toFixed(2)}\`;
    }`
  },
  "inflation": {
    inputs: `[
      { id: "amount", label: "Initial Amount ($)", type: "number", default: 100 },
      { id: "rate", label: "Average Inflation Rate (%)", type: "number", default: 3 },
      { id: "years", label: "Years", type: "number", default: 10 }
    ]`,
    calculate: `(values) => {
      const futureValue = values.amount * Math.pow(1 + (values.rate / 100), values.years);
      return \`Future Cost: $\${futureValue.toFixed(2)}\`;
    }`
  },
  "commission": {
    inputs: `[
      { id: "sale", label: "Sale Amount ($)", type: "number", default: 5000 },
      { id: "rate", label: "Commission Rate (%)", type: "number", default: 5 }
    ]`,
    calculate: `(values) => {
      const commission = values.sale * (values.rate / 100);
      return \`Commission Earned: $\${commission.toFixed(2)}\`;
    }`
  },
  "loan": {
    inputs: `[
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 10000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 5 },
      { id: "months", label: "Loan Term (Months)", type: "number", default: 36 }
    ]`,
    calculate: `(values) => {
      if (values.months <= 0) return "Term must be > 0";
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.months;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalInterest = (monthly * n) - p;
      return \`Monthly Payment: $\${monthly.toFixed(2)}\\nTotal Interest: $\${totalInterest.toFixed(2)}\`;
    }`
  },
  "student-loan": {
    inputs: `[
      { id: "principal", label: "Student Loan Amount ($)", type: "number", default: 30000 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 4.5 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 10 }
    ]`,
    calculate: `(values) => {
      if (values.years <= 0) return "Term must be > 0";
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return \`Monthly Payment: $\${monthly.toFixed(2)}\`;
    }`
  },
  "basic": {
    inputs: `[
      { id: "num1", label: "Number 1", type: "number", default: 10 },
      { id: "num2", label: "Number 2", type: "number", default: 5 }
    ]`,
    calculate: `(values) => {
      const a = values.num1;
      const b = values.num2;
      return \`Addition: \${a + b}\\nSubtraction: \${a - b}\\nMultiplication: \${a * b}\\nDivision: \${b !== 0 ? (a / b) : 'Error (Divide by 0)'}\`;
    }`
  },
  "rng": {
    inputs: `[
      { id: "min", label: "Minimum Value", type: "number", default: 1 },
      { id: "max", label: "Maximum Value", type: "number", default: 100 }
    ]`,
    calculate: `(values) => {
      if (values.min >= values.max) return "Min must be less than Max";
      const rand = Math.floor(Math.random() * (values.max - values.min + 1)) + values.min;
      return \`Random Number:\\n\${rand}\`;
    }`
  },
  "exponent": {
    inputs: `[
      { id: "base", label: "Base (x)", type: "number", default: 2 },
      { id: "power", label: "Exponent (y)", type: "number", default: 8 }
    ]`,
    calculate: `(values) => {
      const result = Math.pow(values.base, values.power);
      return \`\${values.base}^\${values.power} = \${result.toLocaleString('en-US', {maximumFractionDigits: 6})}\`;
    }`
  },
  "binary": {
    inputs: `[
      { id: "decimal", label: "Decimal Number", type: "number", default: 255 }
    ]`,
    calculate: `(values) => {
      const num = Math.floor(values.decimal);
      if (num < 0) return "Please enter a positive integer";
      return \`Binary: \${num.toString(2)}\\nHex: \${num.toString(16).toUpperCase()}\\nOctal: \${num.toString(8)}\`;
    }`
  },
  "hex": {
    inputs: `[
      { id: "decimal", label: "Decimal Number", type: "number", default: 4095 }
    ]`,
    calculate: `(values) => {
      const num = Math.floor(values.decimal);
      if (num < 0) return "Please enter a positive integer";
      return \`Hexadecimal:\\n#\${num.toString(16).toUpperCase()}\`;
    }`
  },
  "bmr": {
    inputs: `[
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "age", label: "Age (Years)", type: "number", default: 30 },
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", default: 1 }
    ]`,
    calculate: `(values) => {
      let bmr = (10 * values.weight) + (6.25 * values.height) - (5 * values.age);
      bmr = values.gender === 1 ? bmr + 5 : bmr - 161;
      return \`Basal Metabolic Rate:\\n\${Math.round(bmr)} Calories/day\`;
    }`
  },
  "ideal-weight": {
    inputs: `[
      { id: "height", label: "Height (cm)", type: "number", default: 175 },
      { id: "gender", label: "Gender (1=Male, 2=Female)", type: "number", default: 1 }
    ]`,
    calculate: `(values) => {
      const inchesOver5Ft = (values.height / 2.54) - 60;
      if (inchesOver5Ft < 0) return "Height must be > 5 feet (152.4 cm)";
      const baseWeight = values.gender === 1 ? 52 : 49;
      const factor = values.gender === 1 ? 1.9 : 1.7;
      const idealKg = baseWeight + (factor * inchesOver5Ft);
      return \`Ideal Weight:\\n\${idealKg.toFixed(1)} kg (\${(idealKg * 2.20462).toFixed(1)} lbs)\`;
    }`
  },
  "pace": {
    inputs: `[
      { id: "distance", label: "Distance (km)", type: "number", default: 5 },
      { id: "minutes", label: "Time (Minutes)", type: "number", default: 25 },
      { id: "seconds", label: "Time (Seconds)", type: "number", default: 0 }
    ]`,
    calculate: `(values) => {
      if (values.distance <= 0) return "Distance must be > 0";
      const totalMinutes = values.minutes + (values.seconds / 60);
      const pacePerKm = totalMinutes / values.distance;
      const paceMins = Math.floor(pacePerKm);
      const paceSecs = Math.round((pacePerKm - paceMins) * 60);
      return \`Pace:\\n\${paceMins}:\${paceSecs.toString().padStart(2, '0')} per km\`;
    }`
  },
  "mileage": {
    inputs: `[
      { id: "distance", label: "Distance Driven (Miles)", type: "number", default: 300 },
      { id: "fuel", label: "Fuel Used (Gallons)", type: "number", default: 12 },
      { id: "price", label: "Fuel Price ($/Gallon)", type: "number", default: 3.50 }
    ]`,
    calculate: `(values) => {
      if (values.fuel <= 0) return "Fuel used must be > 0";
      const mpg = values.distance / values.fuel;
      const totalCost = values.fuel * values.price;
      const costPerMile = totalCost / values.distance;
      return \`\${mpg.toFixed(1)} MPG\\nTotal Cost: $\${totalCost.toFixed(2)}\\nCost/Mile: $\${costPerMile.toFixed(2)}\`;
    }`
  },
  "time": {
    inputs: `[
      { id: "hours", label: "Hours", type: "number", default: 2 },
      { id: "minutes", label: "Minutes", type: "number", default: 30 },
      { id: "seconds", label: "Seconds", type: "number", default: 0 }
    ]`,
    calculate: `(values) => {
      const totalSeconds = (values.hours * 3600) + (values.minutes * 60) + values.seconds;
      return \`Total Time:\\n\${totalSeconds.toLocaleString()} Seconds\\n\${(totalSeconds / 60).toFixed(2)} Minutes\`;
    }`
  },
  "percent-error": {
    inputs: `[
      { id: "observed", label: "Observed Value", type: "number", default: 10 },
      { id: "trueValue", label: "True Value", type: "number", default: 12 }
    ]`,
    calculate: `(values) => {
      if (values.trueValue === 0) return "Error: True value cannot be 0";
      const result = (Math.abs(values.observed - values.trueValue) / Math.abs(values.trueValue)) * 100;
      return \`\${result.toFixed(2)}%\`;
    }`
  },
  "mortgage": {
    inputs: `[
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 300000 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 30 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ]`,
    calculate: `(values) => {
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return \`Monthly Payment: $\${monthly.toFixed(2)}\`;
    }`
  },
  "compound-interest": {
    inputs: `[
      { id: "principal", label: "Initial Investment ($)", type: "number", default: 10000 },
      { id: "rate", label: "Annual Interest Rate (%)", type: "number", default: 7 },
      { id: "years", label: "Years to Grow", type: "number", default: 10 },
      { id: "contribution", label: "Monthly Contribution ($)", type: "number", default: 500 }
    ]`,
    calculate: `(values) => {
      const p = values.principal;
      const r = (values.rate / 100);
      const t = values.years;
      const c = values.contribution;
      const n = 12;
      
      const principalFV = p * Math.pow(1 + r/n, n * t);
      const contributionFV = r === 0 ? c * n * t : c * (Math.pow(1 + r/n, n * t) - 1) / (r/n);
      const totalBalance = principalFV + contributionFV;
      
      return \`Total Balance: $\${totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\`;
    }`
  },
  "auto-loan": {
    inputs: `[
      { id: "price", label: "Vehicle Price ($)", type: "number", default: 30000 },
      { id: "down", label: "Down Payment ($)", type: "number", default: 5000 },
      { id: "months", label: "Loan Term (Months)", type: "number", default: 60 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ]`,
    calculate: `(values) => {
      const p = values.price - values.down;
      if (p <= 0) return "Monthly Payment: $0.00 (Fully paid off)";
      const r = (values.rate / 100) / 12;
      const n = values.months;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return \`Monthly Payment: $\${monthly.toFixed(2)}\`;
    }`
  },
  "bmi": {
    inputs: `[
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "height", label: "Height (cm)", type: "number", default: 170 }
    ]`,
    calculate: `(values) => {
      const w = values.weight;
      const h = values.height / 100;
      if (h <= 0) return "Invalid height";
      const bmi = w / (h * h);
      let status = "Obese";
      if (bmi < 18.5) status = "Underweight";
      else if (bmi < 24.9) status = "Normal";
      else if (bmi < 29.9) status = "Overweight";
      return \`BMI: \${bmi.toFixed(1)} (\${status})\`;
    }`
  },
  "salary": {
    inputs: `[
      { id: "hourly", label: "Hourly Wage ($)", type: "number", default: 25 },
      { id: "hours", label: "Hours per Week", type: "number", default: 40 }
    ]`,
    calculate: `(values) => {
      const weekly = values.hourly * values.hours;
      const annual = weekly * 52;
      return \`Annual Salary: $\${annual.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\`;
    }`
  },
  "fraction": {
    inputs: `[
      { id: "n1", label: "Numerator 1", type: "number", default: 1 },
      { id: "d1", label: "Denominator 1", type: "number", default: 2 },
      { id: "n2", label: "Numerator 2", type: "number", default: 1 },
      { id: "d2", label: "Denominator 2", type: "number", default: 4 }
    ]`,
    calculate: `(values) => {
      if (values.d1 === 0 || values.d2 === 0) return "Denominator cannot be zero";
      const n = (values.n1 * values.d2) + (values.n2 * values.d1);
      const d = values.d1 * values.d2;
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const divisor = Math.abs(gcd(n, d));
      if (d/divisor === 1) return \`Sum: \${n/divisor}\`;
      return \`Sum: \${n/divisor} / \${d/divisor}\`;
    }`
  },
  "amortization": {
    inputs: `[
      { id: "principal", label: "Loan Amount ($)", type: "number", default: 300000 },
      { id: "years", label: "Loan Term (Years)", type: "number", default: 30 },
      { id: "rate", label: "Interest Rate (%)", type: "number", default: 6.5 }
    ]`,
    calculate: `(values) => {
      const p = values.principal;
      const r = (values.rate / 100) / 12;
      const n = values.years * 12;
      const monthly = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPaid = monthly * n;
      const totalInterest = totalPaid - p;
      return \`Total Interest Paid: $\${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\`;
    }`
  },
  "age": {
    inputs: `[
      { id: "byear", label: "Birth Year", type: "number", default: 1990 },
      { id: "bmonth", label: "Birth Month (1-12)", type: "number", default: 5 },
      { id: "cyear", label: "Current Year", type: "number", default: new Date().getFullYear() },
      { id: "cmonth", label: "Current Month", type: "number", default: new Date().getMonth() + 1 }
    ]`,
    calculate: `(values) => {
      let age = values.cyear - values.byear;
      if (values.cmonth < values.bmonth) age--;
      return \`Age: \${age} years old\`;
    }`
  },
  "margin": {
    inputs: `[
      { id: "cost", label: "Cost ($)", type: "number", default: 50 },
      { id: "revenue", label: "Revenue ($)", type: "number", default: 100 }
    ]`,
    calculate: `(values) => {
      if (values.revenue === 0) return "Revenue cannot be zero";
      const grossProfit = values.revenue - values.cost;
      const margin = (grossProfit / values.revenue) * 100;
      return \`Profit Margin: \${margin.toFixed(2)}%\`;
    }`
  },
  "percentage": {
    inputs: `[
      { id: "percent", label: "What is (%)", type: "number", default: 20 },
      { id: "number", label: "of", type: "number", default: 150 }
    ]`,
    calculate: `(values) => {
      const res = (values.percent / 100) * values.number;
      return \`Result: \${res.toFixed(2)}\`;
    }`
  },
  "rent": {
    inputs: `[
      { id: "income", label: "Monthly Income ($)", type: "number", default: 5000 },
      { id: "rule", label: "Percentage Rule (%)", type: "number", default: 30 }
    ]`,
    calculate: `(values) => {
      const maxRent = (values.income * values.rule) / 100;
      return \`Max Recommended Rent: $\${maxRent.toFixed(2)} / month\`;
    }`
  },
  "real-estate": {
    inputs: `[
      { id: "price", label: "Property Price ($)", type: "number", default: 500000 },
      { id: "rent", label: "Monthly Rent ($)", type: "number", default: 3000 }
    ]`,
    calculate: `(values) => {
      const annualRent = values.rent * 12;
      if (values.price <= 0) return "Price must be > 0";
      const grossYield = (annualRent / values.price) * 100;
      return \`Gross Rental Yield: \${grossYield.toFixed(2)}%\`;
    }`
  },
  "dti": {
    inputs: `[
      { id: "debt", label: "Monthly Debt Payments ($)", type: "number", default: 1500 },
      { id: "income", label: "Gross Monthly Income ($)", type: "number", default: 5000 }
    ]`,
    calculate: `(values) => {
      if (values.income <= 0) return "Income must be > 0";
      const dti = (values.debt / values.income) * 100;
      let status = "High Risk";
      if (dti <= 36) status = "Healthy";
      else if (dti <= 43) status = "Acceptable";
      return \`Debt-to-Income Ratio: \${dti.toFixed(2)}% (\${status})\`;
    }`
  },
  "scientific": {
    inputs: `[
      { id: "val", label: "Value (x)", type: "number", default: 2 }
    ]`,
    calculate: `(values) => {
      const x = values.val;
      return \`x² = \${x*x}, √x = \${x>=0 ? Math.sqrt(x).toFixed(4) : 'NaN'}, ln(x) = \${x>0 ? Math.log(x).toFixed(4) : 'NaN'}\`;
    }`
  },
  "calorie": {
    inputs: `[
      { id: "weight", label: "Weight (kg)", type: "number", default: 70 },
      { id: "minutes", label: "Exercise Duration (mins)", type: "number", default: 30 },
      { id: "met", label: "MET Value (e.g. Running=9.8)", type: "number", default: 9.8 }
    ]`,
    calculate: `(values) => {
      const burned = (values.met * values.weight * 3.5) / 200 * values.minutes;
      return \`Calories Burned: \${Math.round(burned)} kcal\`;
    }`
  },
  "gpa": {
    inputs: `[
      { id: "grade1", label: "Class 1 (0-4)", type: "number", default: 4 },
      { id: "credit1", label: "Credits 1", type: "number", default: 3 },
      { id: "grade2", label: "Class 2 (0-4)", type: "number", default: 3.5 },
      { id: "credit2", label: "Credits 2", type: "number", default: 4 }
    ]`,
    calculate: `(values) => {
      const totalPoints = (values.grade1 * values.credit1) + (values.grade2 * values.credit2);
      const totalCredits = values.credit1 + values.credit2;
      if (totalCredits === 0) return "GPA: 0.00";
      return \`GPA: \${(totalPoints / totalCredits).toFixed(2)}\`;
    }`
  },
  "credit-card-payoff": {
    inputs: `[
      { id: "balance", label: "Credit Card Balance ($)", type: "number", default: 5000 },
      { id: "rate", label: "Interest Rate (APR %)", type: "number", default: 18.9 },
      { id: "payment", label: "Monthly Payment ($)", type: "number", default: 150 }
    ]`,
    calculate: `(values) => {
      const b = values.balance;
      const r = (values.rate / 100) / 12;
      const p = values.payment;
      if (p <= b * r) return "Payment too low to cover interest.";
      const months = -Math.log(1 - (b * r) / p) / Math.log(1 + r);
      const totalPaid = months * p;
      const totalInterest = totalPaid - b;
      return \`Months to Payoff: \${Math.ceil(months)}\\nTotal Interest: $\${totalInterest.toFixed(2)}\`;
    }`
  },
  "debt-consolidation": {
    inputs: `[
      { id: "totalDebt", label: "Total Debt ($)", type: "number", default: 15000 },
      { id: "oldRate", label: "Average Old APR (%)", type: "number", default: 20 },
      { id: "newRate", label: "New Consolidation APR (%)", type: "number", default: 10 },
      { id: "years", label: "Payoff Time (Years)", type: "number", default: 3 }
    ]`,
    calculate: `(values) => {
      const d = values.totalDebt;
      const t = values.years * 12;
      const r1 = (values.oldRate / 100) / 12;
      const r2 = (values.newRate / 100) / 12;
      const oldPmt = (d * r1 * Math.pow(1 + r1, t)) / (Math.pow(1 + r1, t) - 1);
      const newPmt = (d * r2 * Math.pow(1 + r2, t)) / (Math.pow(1 + r2, t) - 1);
      const savings = (oldPmt - newPmt) * t;
      return \`New Monthly Payment: $\${newPmt.toFixed(2)}\\nTotal Saved: $\${savings.toFixed(2)}\`;
    }`
  },
  "area": {
    inputs: `[
      { id: "length", label: "Length / Base", type: "number", default: 10 },
      { id: "width", label: "Width / Height", type: "number", default: 5 }
    ]`,
    calculate: `(values) => {
      const rectArea = values.length * values.width;
      const triArea = (values.length * values.width) / 2;
      return \`Rectangle Area: \${rectArea.toFixed(2)}\\nTriangle Area: \${triArea.toFixed(2)}\`;
    }`
  },
  "volume": {
    inputs: `[
      { id: "length", label: "Length", type: "number", default: 10 },
      { id: "width", label: "Width", type: "number", default: 5 },
      { id: "height", label: "Height", type: "number", default: 4 }
    ]`,
    calculate: `(values) => {
      const boxVolume = values.length * values.width * values.height;
      return \`Box Volume: \${boxVolume.toFixed(2)} cubic units\`;
    }`
  }
};

let out = `export const calculatorRegistry = {\n`;

for (const calc of unique) {
  let inputsStr = `[]`;
  let calcStr = `() => "This calculator is currently under construction."`;
  
  if (topCalculators[calc.slug]) {
    inputsStr = topCalculators[calc.slug].inputs;
    calcStr = topCalculators[calc.slug].calculate;
  }
  
  out += `  "${calc.slug}": {
    category: "${calc.category}",
    title: "${calc.title}",
    inputs: ${inputsStr},
    calculate: ${calcStr}
  },\n`;
}

out += `};\n`;

fs.mkdirSync('src/lib', { recursive: true });
fs.writeFileSync('src/lib/calculatorRegistry.ts', out);
console.log('Generated src/lib/calculatorRegistry.ts with ' + unique.length + ' calculators.');