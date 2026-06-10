export interface Subtopic {
  id: string;
  name: string;
  description: string;
}

export interface TopicArea {
  id: string;
  name: string;
  weight: string;
  subtopics: Subtopic[];
}

export const CFA_CURRICULUM: TopicArea[] = [
  {
    id: "ethics",
    name: "Ethical and Professional Standards",
    weight: "15-20%",
    subtopics: [
      { id: "ethics-1", name: "Ethics and Trust in the Investment Profession", description: "Foundations of ethics and trust." },
      { id: "ethics-2", name: "Code of Ethics and Standards of Professional Conduct", description: "The core standards of the CFA Institute." },
      { id: "ethics-3", name: "Guidance for Standards I-VII", description: "Detailed application of the standards." },
      { id: "ethics-4", name: "Global Investment Performance Standards (GIPS)", description: "Standardized reporting of investment performance." }
    ]
  },
  {
    id: "quant",
    name: "Quantitative Methods",
    weight: "8-12%",
    subtopics: [
      { id: "quant-1", name: "The Time Value of Money", description: "Present and future value calculations." },
      { id: "quant-2", name: "Organizing, Visualizing, and Describing Data", description: "Descriptive statistics and data presentation." },
      { id: "quant-3", name: "Probability Concepts", description: "Probability rules and distributions." },
      { id: "quant-4", name: "Common Probability Distributions", description: "Normal, binomial, and lognormal distributions." },
      { id: "quant-5", name: "Sampling and Estimation", description: "Sampling methods and confidence intervals." },
      { id: "quant-6", name: "Hypothesis Testing", description: "Testing statistical hypotheses." },
      { id: "quant-7", name: "Linear Regression", description: "Simple linear regression analysis." }
    ]
  },
  {
    id: "econ",
    name: "Economics",
    weight: "8-12%",
    subtopics: [
      { id: "econ-1", name: "Firm and Market Structures", description: "Perfect competition, monopoly, oligopoly." },
      { id: "econ-2", name: "Understanding Business Cycles", description: "Inflation, unemployment, and economic growth." },
      { id: "econ-3", name: "Monetary and Fiscal Policy", description: "Central bank and government actions." },
      { id: "econ-4", name: "International Trade and Capital Flows", description: "Comparative advantage and balance of payments." },
      { id: "econ-5", name: "Currency Exchange Rates", description: "Forex markets and rate determination." }
    ]
  },
  {
    id: "fsa",
    name: "Financial Statement Analysis",
    weight: "13-17%",
    subtopics: [
      { id: "fsa-1", name: "Introduction to Financial Statement Analysis", description: "The framework for analysis." },
      { id: "fsa-2", name: "Financial Reporting Standards", description: "IFRS vs. US GAAP." },
      { id: "fsa-3", name: "Understanding Income Statements", description: "Revenue and expense recognition." },
      { id: "fsa-4", name: "Understanding Balance Sheets", description: "Assets, liabilities, and equity." },
      { id: "fsa-5", name: "Understanding Cash Flow Statements", description: "Operating, investing, and financing flows." },
      { id: "fsa-6", name: "Financial Analysis Techniques", description: "Ratio analysis and common-size statements." },
      { id: "fsa-7", name: "Inventories", description: "LIFO, FIFO, and weighted average cost." },
      { id: "fsa-8", name: "Long-Lived Assets", description: "Capitalization vs. expensing, depreciation." },
      { id: "fsa-9", name: "Income Taxes", description: "Deferred tax assets and liabilities." },
      { id: "fsa-10", name: "Non-Current Liabilities", description: "Bonds and leases." }
    ]
  },
  {
    id: "corp",
    name: "Corporate Issuers",
    weight: "8-12%",
    subtopics: [
      { id: "corp-1", name: "Corporate Structures and Governance", description: "Stakeholder management and board oversight." },
      { id: "corp-2", name: "Capital Investment", description: "NPV, IRR, and capital budgeting." },
      { id: "corp-3", name: "Working Capital Management", description: "Liquidity and short-term funding." },
      { id: "corp-4", name: "Cost of Capital", description: "WACC and cost of equity/debt." },
      { id: "corp-5", name: "Capital Structure", description: "Leverage and financing decisions." }
    ]
  },
  {
    id: "equity",
    name: "Equity Investments",
    weight: "10-12%",
    subtopics: [
      { id: "equity-1", name: "Market Organization and Structure", description: "Types of markets and orders." },
      { id: "equity-2", name: "Security Market Indices", description: "Index construction and weighting." },
      { id: "equity-3", name: "Market Efficiency", description: "Weak, semi-strong, and strong forms." },
      { id: "equity-4", name: "Overview of Equity Securities", description: "Common and preferred stock." },
      { id: "equity-5", name: "Introduction to Industry and Company Analysis", description: "Porter's Five Forces and life cycles." },
      { id: "equity-6", name: "Equity Valuation", description: "DCF, multiples, and asset-based models." }
    ]
  },
  {
    id: "fi",
    name: "Fixed Income",
    weight: "10-12%",
    subtopics: [
      { id: "fi-1", name: "Fixed-Income Securities: Defining Elements", description: "Bond features and types." },
      { id: "fi-2", name: "Fixed-Income Markets: Issuance, Trading, and Funding", description: "Primary and secondary markets." },
      { id: "fi-3", name: "Introduction to Fixed-Income Valuation", description: "Bond pricing and yield measures." },
      { id: "fi-4", name: "Introduction to Asset-Backed Securities", description: "MBS and ABS structures." },
      { id: "fi-5", name: "Understanding Fixed-Income Risk and Return", description: "Duration and convexity." },
      { id: "fi-6", name: "Fundamentals of Credit Analysis", description: "Credit ratings and spreads." }
    ]
  },
  {
    id: "derivatives",
    name: "Derivatives",
    weight: "5-8%",
    subtopics: [
      { id: "derivatives-1", name: "Derivative Markets and Instruments", description: "Forwards, futures, options, and swaps." },
      { id: "derivatives-2", name: "Basics of Derivative Pricing and Valuation", description: "No-arbitrage principle." },
      { id: "derivatives-3", name: "Option Replication and Put-Call Parity", description: "Relationships between options and underlying." }
    ]
  },
  {
    id: "alt",
    name: "Alternative Investments",
    weight: "5-8%",
    subtopics: [
      { id: "alt-1", name: "Introduction to Alternative Investments", description: "Hedge funds, private equity, real estate, commodities." }
    ]
  },
  {
    id: "port",
    name: "Portfolio Management",
    weight: "5-8%",
    subtopics: [
      { id: "port-1", name: "Portfolio Management: An Overview", description: "The portfolio perspective." },
      { id: "port-2", name: "Portfolio Risk and Return: Part I", description: "Risk measures and diversification." },
      { id: "port-3", name: "Portfolio Risk and Return: Part II", description: "CAPM and the SML." },
      { id: "port-4", name: "Basics of Portfolio Planning and Construction", description: "The IPS and asset allocation." }
    ]
  }
];
