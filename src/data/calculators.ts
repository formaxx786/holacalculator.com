export interface FieldOption {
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
  {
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
  },
  {
    slug: "calorie",
    category: "health",
    title: "Calorie Burn",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "gpa",
    category: "other",
    title: "GPA Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "scientific",
    category: "math",
    title: "Scientific",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "amortization",
    category: "finance",
    title: "Amortization Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "mortgage-payoff",
    category: "finance",
    title: "Mortgage Payoff Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "house-affordability",
    category: "finance",
    title: "House Affordability Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "rent",
    category: "finance",
    title: "Rent Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "dti",
    category: "finance",
    title: "Debt-to-Income (DTI) Ratio",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "real-estate",
    category: "finance",
    title: "Real Estate Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "refinance",
    category: "finance",
    title: "Refinance Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "rental-property",
    category: "finance",
    title: "Rental Property Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "apr",
    category: "finance",
    title: "APR Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "fha-loan",
    category: "finance",
    title: "FHA Loan Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "va-mortgage",
    category: "finance",
    title: "VA Mortgage Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "home-equity",
    category: "finance",
    title: "Home Equity Loan Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "heloc",
    category: "finance",
    title: "HELOC Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "down-payment",
    category: "finance",
    title: "Down Payment Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "rent-vs-buy",
    category: "finance",
    title: "Rent vs. Buy Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "auto-lease",
    category: "finance",
    title: "Auto Lease Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "cash-back-vs-low-interest",
    category: "finance",
    title: "Cash Back vs. Low Interest",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "interest",
    category: "finance",
    title: "Interest Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "investment",
    category: "finance",
    title: "Investment Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "retirement",
    category: "finance",
    title: "Retirement Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "pension",
    category: "finance",
    title: "Pension Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "social-security",
    category: "finance",
    title: "Social Security Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "annuity",
    category: "finance",
    title: "Annuity Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "annuity-payout",
    category: "finance",
    title: "Annuity Payout Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "roth-ira",
    category: "finance",
    title: "Roth IRA Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "ira",
    category: "finance",
    title: "IRA Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "rmd",
    category: "finance",
    title: "RMD Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "income-tax",
    category: "finance",
    title: "Income Tax Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "salary",
    category: "finance",
    title: "Salary Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "take-home-paycheck",
    category: "finance",
    title: "Take-Home Paycheck Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "marriage-tax",
    category: "finance",
    title: "Marriage Tax Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "estate-tax",
    category: "finance",
    title: "Estate Tax Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "commission",
    category: "finance",
    title: "Commission Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "loan",
    category: "finance",
    title: "Loan Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "credit-card-payoff",
    category: "finance",
    title: "Credit Card Payoff Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "debt-consolidation",
    category: "finance",
    title: "Debt Consolidation Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "student-loan",
    category: "finance",
    title: "Student Loan Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "currency",
    category: "finance",
    title: "Currency Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "inflation",
    category: "finance",
    title: "Inflation Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "sales-tax",
    category: "finance",
    title: "Sales Tax Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "basic",
    category: "math",
    title: "Basic Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "fraction",
    category: "math",
    title: "Fraction Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "rng",
    category: "math",
    title: "Random Number Generator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "percent-error",
    category: "math",
    title: "Percent Error Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "exponent",
    category: "math",
    title: "Exponent Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "binary",
    category: "math",
    title: "Binary Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "hex",
    category: "math",
    title: "Hex Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "number-sequence",
    category: "math",
    title: "Number Sequence Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "sample-size",
    category: "math",
    title: "Sample Size Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "probability",
    category: "math",
    title: "Probability Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "statistics",
    category: "math",
    title: "Statistics Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "mean-median-mode",
    category: "math",
    title: "Mean / Median / Mode / Range",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "permutation-combination",
    category: "math",
    title: "Permutation and Combination",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "z-score",
    category: "math",
    title: "Z-Score Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "confidence-interval",
    category: "math",
    title: "Confidence Interval Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "standard-deviation",
    category: "math",
    title: "Standard Deviation Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "triangle",
    category: "math",
    title: "Triangle Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "volume",
    category: "math",
    title: "Volume Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "slope",
    category: "math",
    title: "Slope Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "area",
    category: "math",
    title: "Area Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "distance",
    category: "math",
    title: "Distance Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "body-fat",
    category: "health",
    title: "Body Fat Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "bmr",
    category: "health",
    title: "BMR Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "ideal-weight",
    category: "health",
    title: "Ideal Weight Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "lean-body-mass",
    category: "health",
    title: "Lean Body Mass Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "healthy-weight",
    category: "health",
    title: "Healthy Weight Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "army-body-fat",
    category: "health",
    title: "Army Body Fat Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "pace",
    category: "health",
    title: "Pace Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "mileage",
    category: "other",
    title: "Mileage Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "time",
    category: "other",
    title: "Time Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "date",
    category: "other",
    title: "Date Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "age",
    category: "other",
    title: "Age Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
  {
    slug: "concrete",
    category: "other",
    title: "Concrete / Construction Calculator",
    description: "This calculator is currently under construction.",
    formulaKey: "coming_soon",
    inputs: [],
    outputs: []
  },
];
