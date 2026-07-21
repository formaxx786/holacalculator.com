const fs = require('fs');
const unique = JSON.parse(fs.readFileSync('calculators_parsed.json', 'utf8'));

const implementedSlugs = ['compound-interest', 'mortgage', 'bmi', 'percentage', 'auto-loan'];

const implementedCodes = `  {
    slug: "compound-interest",
    category: "finance",
    title: "Compound Interest Calculator",
    description: "Calculate how your money can grow over time with compound interest.",
    formulaKey: "compound_interest",
    inputs: [
      { id: "principal", label: "Initial Investment", type: "number", min: 0, max: 10000000, step: 100, defaultValue: 10000, unit: "$" },
      { id: "rate", label: "Annual Interest Rate", type: "number", min: 0, max: 100, step: 0.1, defaultValue: 7, unit: "%" },
      { id: "years", label: "Years to Grow", type: "number", min: 1, max: 100, step: 1, defaultValue: 10, unit: "yrs" },
      { id: "contribution", label: "Monthly Contribution", type: "number", min: 0, max: 100000, step: 100, defaultValue: 500, unit: "$" },
    ],
    outputs: [
      { id: "total_balance", label: "Total Balance", highlight: true, color: "text-blue-500" },
      { id: "total_contributions", label: "Total Contributions" },
      { id: "total_interest", label: "Total Interest Earned", color: "text-emerald-500" }
    ]
  },
  {
    slug: "mortgage",
    category: "finance",
    title: "Mortgage Calculator",
    description: "Estimate your monthly mortgage payments including principal and interest.",
    formulaKey: "mortgage",
    inputs: [
      { id: "home_price", label: "Home Price", type: "number", min: 0, max: 5000000, step: 1000, defaultValue: 400000, unit: "$" },
      { id: "down_payment", label: "Down Payment", type: "number", min: 0, max: 5000000, step: 1000, defaultValue: 80000, unit: "$" },
      { id: "loan_term", label: "Loan Term", type: "select", defaultValue: 30, options: [{ label: "30 Years", value: 30 }, { label: "15 Years", value: 15 }, { label: "10 Years", value: 10 }] },
      { id: "interest_rate", label: "Interest Rate", type: "number", min: 0, max: 20, step: 0.1, defaultValue: 7.0, unit: "%" },
    ],
    outputs: [
      { id: "monthly_payment", label: "Monthly Payment", highlight: true, color: "text-blue-500" },
      { id: "total_principal", label: "Total Principal" },
      { id: "total_interest", label: "Total Interest Paid", color: "text-red-500" }
    ]
  },
  {
    slug: "bmi",
    category: "health",
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index (BMI) to see if you are at a healthy weight.",
    formulaKey: "bmi",
    inputs: [
      { id: "weight", label: "Weight", type: "number", min: 20, max: 500, step: 1, defaultValue: 70, unit: "kg" },
      { id: "height", label: "Height", type: "number", min: 50, max: 250, step: 1, defaultValue: 170, unit: "cm" }
    ],
    outputs: [
      { id: "bmi", label: "Your BMI", highlight: true, color: "text-blue-500" },
      { id: "status", label: "Weight Status" }
    ]
  },
  {
    slug: "percentage",
    category: "math",
    title: "Percentage Calculator",
    description: "Quickly calculate percentages, find out what percent one number is of another, or calculate percentage change.",
    formulaKey: "percentage",
    inputs: [
      { id: "percent", label: "What is", type: "number", min: 0, max: 1000, step: 1, defaultValue: 20, unit: "%" },
      { id: "number", label: "of", type: "number", min: 0, max: 1000000, step: 1, defaultValue: 150, unit: "" }
    ],
    outputs: [
      { id: "result", label: "Result", highlight: true, color: "text-blue-500" }
    ]
  },
  {
    slug: "auto-loan",
    category: "finance",
    title: "Auto Loan Calculator",
    description: "Estimate your monthly car payments.",
    formulaKey: "auto_loan",
    inputs: [
      { id: "vehicle_price", label: "Vehicle Price", type: "number", min: 0, max: 200000, step: 500, defaultValue: 30000, unit: "$" },
      { id: "down_payment", label: "Down Payment", type: "number", min: 0, max: 200000, step: 500, defaultValue: 5000, unit: "$" },
      { id: "loan_term", label: "Loan Term (Months)", type: "number", min: 12, max: 96, step: 12, defaultValue: 60, unit: "mo" },
      { id: "interest_rate", label: "Interest Rate", type: "number", min: 0, max: 30, step: 0.1, defaultValue: 6.5, unit: "%" },
    ],
    outputs: [
      { id: "monthly_payment", label: "Monthly Payment", highlight: true, color: "text-blue-500" },
      { id: "total_loan", label: "Total Loan Amount" },
      { id: "total_interest", label: "Total Interest Paid", color: "text-red-500" }
    ]
  }`;

let out = `export interface FieldOption {
  label: string;
  value: string | number;
}

export interface InputField {
  id: string;
  label: string;
  type?: 'number' | 'range' | 'select';
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | string;
  unit?: string;
  options?: FieldOption[];
}

export interface OutputField {
  id: string;
  label: string;
  unit?: string;
  highlight?: boolean;
  color?: string;
}

export interface CalculatorSchema {
  slug: string;
  category: string;
  title: string;
  description: string;
  inputs: InputField[];
  outputs: OutputField[];
  formulaKey: string;
}

export const calculators: CalculatorSchema[] = [
${implementedCodes},
`;

for (const calc of unique) {
  if (implementedSlugs.includes(calc.slug)) continue;
  
  out += `  {
    slug: "${calc.slug}",
    category: "${calc.category}",
    title: "${calc.title}",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
`;
}

out += `];\n`;

fs.writeFileSync('src/data/calculators.ts', out);
console.log('Updated src/data/calculators.ts successfully.');
