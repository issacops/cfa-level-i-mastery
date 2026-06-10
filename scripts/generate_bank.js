import fs from 'fs';
import path from 'path';

// Static conceptual questions for Ethics, Economics, FSA, Governance, Alternatives, etc.
const staticQuestions = [
  // ETHICS
  {
    "id": "q-ethics-1-1",
    "topicId": "ethics",
    "subtopicId": "ethics-1",
    "conceptId": "ethics-1",
    "text": "An investment analyst recently discovered that her firm's high-frequency trading algorithm inadvertently engages in market manipulation. The compliance officer dismisses her concerns. Under CFA Institute Standards, which of the following is her MOST appropriate next step?",
    "options": [
      "Report the violation to the local financial regulatory authority immediately.",
      "Document the conversation, report to a higher authority within the firm, and dissociate from the activity.",
      "Continue working but refuse to analyze assets traded by the algorithm."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Standard I(A) Knowledge of the Law: Members must dissociate from illegal or unethical activity. They should report up the chain of command and if unresolved, dissociate from the activity. Whistleblowing to external authorities is only required if mandated by local law.",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-1-2",
    "topicId": "ethics",
    "subtopicId": "ethics-1",
    "conceptId": "ethics-1",
    "text": "According to the Code of Ethics, CFA Institute members and candidates must practice and encourage others to practice in a professional and ethical manner that will:",
    "options": [
      "Reflect credit on themselves and the CFA Institute.",
      "Maximize shareholder value for their employers.",
      "Guarantee positive returns for retail clients."
    ],
    "correctAnswerIndex": 0,
    "explanation": "The Code of Ethics states that members must practice and encourage others to practice in a professional and ethical manner that will reflect credit on themselves and the profession.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-2-1",
    "topicId": "ethics",
    "subtopicId": "ethics-2",
    "conceptId": "ethics-2",
    "text": "A portfolio manager allocates oversubscribed IPO shares to his clients' accounts based on the total AUM of each account. Is this allocation method a violation of Standard III(B) Fair Dealing?",
    "options": [
      "No, pro-rata allocation based on AUM is considered standard and fair.",
      "Yes, because oversubscribed IPOs must be allocated equally to all accounts regardless of size.",
      "Yes, allocating based on account size disadvantages smaller accounts and violates fair dealing."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Standard III(B) Fair Dealing requires fair treatment of clients. Pro-rata allocation based on order size (or AUM if order size is proportional) is generally considered a fair allocation method for oversubscribed issues, provided it is disclosed to clients.",
    "difficulty": 4,
    "errorTags": ["Misreading"]
  },
  {
    "id": "q-ethics-2-2",
    "topicId": "ethics",
    "subtopicId": "ethics-2",
    "conceptId": "ethics-2",
    "text": "A candidate writes on a social media forum: 'The CFA Level I exam was extremely easy. The questions on financial statement analysis were almost identical to the practice questions from the mock exam.' Does this violate Standard VII(A) Conduct as Participants in CFA Institute Programs?",
    "options": [
      "No, because the candidate did not disclose specific exam questions.",
      "Yes, because expressing an opinion on exam difficulty is prohibited.",
      "Yes, because comparing exam questions to mock questions violates exam security."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Standard VII(A) prohibits candidates from disclosing confidential exam materials or specific details of questions. Expressing general opinions about exam difficulty or overall topic coverage does not violate the standard, provided no specific content is revealed.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-3-1",
    "topicId": "ethics",
    "subtopicId": "ethics-3",
    "conceptId": "ethics-3",
    "text": "To comply with Standard V(A) Diligence and Reasonable Basis, an analyst relying on secondary or third-party research must:",
    "options": [
      "Verify that the third-party research is historically accurate 100% of the time.",
      "Make reasonable and diligent efforts to determine whether the research is sound.",
      "Disclose the name of the third-party firm in every report but does not need to verify the research."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Standard V(A) requires analysts to make reasonable and diligent efforts to determine whether third-party research is sound. They do not need to guarantee its accuracy, but they cannot blindly rely on it without a reasonable basis.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-3-2",
    "topicId": "ethics",
    "subtopicId": "ethics-3",
    "conceptId": "ethics-3",
    "text": "An analyst changes her recommendation from Buy to Hold for a stock. She emails the change to all her high-net-worth clients at 8:00 AM, and publishes the report on the firm's public website at 10:00 AM. Has she violated Standard III(B) Fair Dealing?",
    "options": [
      "Yes, because she favored high-net-worth clients over other clients.",
      "No, because high-net-worth clients pay higher fees and are entitled to priority.",
      "Yes, because she did not wait 24 hours before publishing on the website."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Standard III(B) Fair Dealing requires members to treat all clients fairly. Communicating investment recommendation changes to a subset of clients (like high-net-worth clients) before others violates fair dealing.",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-4-1",
    "topicId": "ethics",
    "subtopicId": "ethics-4",
    "conceptId": "ethics-4",
    "text": "Under the Global Investment Performance Standards (GIPS), which of the following is a key requirement for composite construction?",
    "options": [
      "Composites must include only discretionary, fee-paying portfolios.",
      "Composites must include all non-discretionary portfolios to prevent bias.",
      "Composites must exclude terminated accounts immediately in the year of termination."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Under GIPS, composites must include all actual, discretionary, fee-paying portfolios managed according to a similar investment strategy. Non-discretionary accounts must be excluded, and terminated accounts must remain in the historical records of the composite.",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-ethics-4-2",
    "topicId": "ethics",
    "subtopicId": "ethics-4",
    "conceptId": "ethics-4",
    "text": "According to GIPS, firms are required to present performance for a minimum of how many years of GIPS-compliant history?",
    "options": [
      "3 years.",
      "5 years.",
      "10 years."
    ],
    "correctAnswerIndex": 1,
    "explanation": "GIPS requires firms to initially present a minimum of 5 years of GIPS-compliant performance history (or since inception if the firm has been in existence for less than 5 years).",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },

  // ECONOMICS
  {
    "id": "q-econ-1-1",
    "topicId": "econ",
    "subtopicId": "econ-1",
    "conceptId": "econ-1",
    "text": "Which market structure is characterized by a kinked demand curve model to explain price rigidity?",
    "options": [
      "Monopolistic competition.",
      "Oligopoly.",
      "Monopoly."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The kinked demand curve model is used in oligopoly markets, where firms believe competitors will match a price decrease but ignore a price increase, leading to a kink in the demand curve and sticky prices.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-1-2",
    "topicId": "econ",
    "subtopicId": "econ-1",
    "conceptId": "econ-1",
    "text": "A market with many firms selling highly differentiated products, low barriers to entry, and significant non-price competition is best described as:",
    "options": [
      "Perfect competition.",
      "Monopolistic competition.",
      "Oligopoly."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Monopolistic competition features many sellers, differentiated products, low barriers to entry, and heavy advertising (non-price competition).",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-2-1",
    "topicId": "econ",
    "subtopicId": "econ-2",
    "conceptId": "econ-2",
    "text": "During which phase of the business cycle is inflation typically rising, economic activity peaking, and capacity utilization reaching high levels?",
    "options": [
      "Expansion.",
      "Late Expansion / Peak.",
      "Contraction."
    ],
    "correctAnswerIndex": 1,
    "explanation": "In the late expansion/peak phase of the business cycle, capacity utilization is high, inflation begins to accelerate, and economic growth starts to slow down before contracting.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-2-2",
    "topicId": "econ",
    "subtopicId": "econ-2",
    "conceptId": "econ-2",
    "text": "Which of the following economic indicators is best classified as a lagging indicator of business cycle peaks and troughs?",
    "options": [
      "Average duration of unemployment.",
      "Building permits for new private housing units.",
      "S&P 500 stock index."
    ],
    "correctAnswerIndex": 0,
    "explanation": "The average duration of unemployment is a lagging indicator because businesses delay hiring or firing workers until the economic direction is well-established. Stock prices and building permits are leading indicators.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-3-1",
    "topicId": "econ",
    "subtopicId": "econ-3",
    "conceptId": "econ-3",
    "text": "If a central bank unexpectedly increases the money supply, the short-run effect on interest rates and real GDP, respectively, will most likely be:",
    "options": [
      "Increase, Increase.",
      "Decrease, Increase.",
      "Decrease, Decrease."
    ],
    "correctAnswerIndex": 1,
    "explanation": "An expansionary monetary policy (increasing money supply) leads to a decrease in interest rates in the short run to stimulate investment and consumption, which increases real GDP.",
    "difficulty": 5,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-4-1",
    "topicId": "econ",
    "subtopicId": "econ-4",
    "conceptId": "econ-4",
    "text": "If Country A can produce a good with fewer resource inputs than Country B, Country A is said to have:",
    "options": [
      "An absolute advantage.",
      "A comparative advantage.",
      "A terms of trade advantage."
    ],
    "correctAnswerIndex": 0,
    "explanation": "An absolute advantage exists when a country can produce a good using fewer resources/inputs than another country. Comparative advantage relates to producing a good at a lower opportunity cost.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-econ-4-2",
    "topicId": "econ",
    "subtopicId": "econ-4",
    "conceptId": "econ-4",
    "text": "Under the Heckscher-Ohlin model of international trade, a country will export goods that:",
    "options": [
      "It has an absolute technology advantage in producing.",
      "Intensively use its relatively abundant factor of production.",
      "Require high levels of government subsidies to compete."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The Heckscher-Ohlin theory states that a country will export goods that intensively use its relatively abundant factors of production (e.g., labor-abundant countries export labor-intensive goods).",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },

  // FINANCIAL STATEMENT ANALYSIS (FSA)
  {
    "id": "q-fsa-1-1",
    "topicId": "fsa",
    "subtopicId": "fsa-1",
    "conceptId": "fsa-1",
    "text": "Which financial statement reports the financial position of a firm at a specific point in time?",
    "options": [
      "Income statement.",
      "Balance sheet.",
      "Statement of cash flows."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The balance sheet reports a company's assets, liabilities, and owners' equity at a specific point in time, whereas the income statement and statement of cash flows report performance over a period of time.",
    "difficulty": 1,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fsa-1-2",
    "topicId": "fsa",
    "subtopicId": "fsa-1",
    "conceptId": "fsa-1",
    "text": "Which of the following is a primary objective of financial statement analysis?",
    "options": [
      "To prepare the general ledger and trial balance.",
      "To assess a company's past performance and future profitability for decision making.",
      "To audit financial disclosures to ensure full compliance with securities law."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The primary objective of financial statement analysis is to evaluate a company's performance, financial position, and future prospects to make informed economic decisions.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fsa-2-1",
    "topicId": "fsa",
    "subtopicId": "fsa-2",
    "conceptId": "fsa-2",
    "text": "The two fundamental qualitative characteristics of financial information under the IASB conceptual framework are:",
    "options": [
      "Comparability and understandability.",
      "Relevance and faithful representation.",
      "Timeliness and verifiability."
    ],
    "correctAnswerIndex": 1,
    "explanation": "According to the IASB Conceptual Framework, relevance and faithful representation are the two fundamental qualitative characteristics. Comparability, verifiability, timeliness, and understandability are enhancing characteristics.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fsa-2-2",
    "topicId": "fsa",
    "subtopicId": "fsa-2",
    "conceptId": "fsa-2",
    "text": "Under IFRS and US GAAP, the responsibility for preparing a company's financial statements lies with the:",
    "options": [
      "Independent external auditor.",
      "Company's management.",
      "Board of directors' audit committee."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Management is solely responsible for preparing and presenting the financial statements. The auditor's role is to express an independent opinion on those statements.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fsa-4-1",
    "topicId": "fsa",
    "subtopicId": "fsa-4",
    "conceptId": "fsa-4",
    "text": "Under IFRS, which of the following is classified as a current liability on the balance sheet?",
    "options": [
      "Deferred tax liabilities.",
      "Bonds payable due in 18 months, with a refinancing agreement in place before the balance sheet date.",
      "Accounts payable due in 30 days."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Accounts payable due in 30 days is a current liability. Under IFRS, deferred tax liabilities are always non-current.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fsa-8-1",
    "topicId": "fsa",
    "subtopicId": "fsa-8",
    "conceptId": "fsa-8",
    "text": "Under IFRS, if a firm revalues an asset upward above its original carrying value, the revaluation surplus is recognized in:",
    "options": [
      "The income statement as a gain.",
      "Other comprehensive income (OCI).",
      "Retained earnings directly."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Under IFRS, a revaluation surplus above historical cost is recognized directly in equity under Other Comprehensive Income (OCI).",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },

  // CORPORATE ISSUERS
  {
    "id": "q-corp-1-1",
    "topicId": "corp",
    "subtopicId": "corp-1",
    "conceptId": "corp-1",
    "text": "According to corporate governance guidelines, the primary responsibility of the board of directors is to:",
    "options": [
      "Manage the daily operations of the company.",
      "Protect and act in the interest of shareholders.",
      "Maximize employee compensation and benefits."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The primary duty of the board of directors is to provide oversight of management and act in the fiduciary interest of the shareholders.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-corp-1-2",
    "topicId": "corp",
    "subtopicId": "corp-1",
    "conceptId": "corp-1",
    "text": "Which of the following describes the 'principal-agent problem' in corporate governance?",
    "options": [
      "Conflicts of interest between shareholders and creditors.",
      "Conflicts of interest between managers (agents) and shareholders (principals).",
      "Disputes between the board of directors and local regulators."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The principal-agent problem arises when managers (agents) act in their own self-interest rather than maximizing the value of the firm for shareholders (principals).",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-corp-3-1",
    "topicId": "corp",
    "subtopicId": "corp-3",
    "conceptId": "corp-3",
    "text": "A company wants to increase its liquidity. Which of the following working capital management actions would achieve this?",
    "options": [
      "Increasing the days sales outstanding (DSO).",
      "Decreasing the days inventory outstanding (DIO).",
      "Decreasing the days payable outstanding (DPO)."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Decreasing DIO means selling inventory faster, which converts inventory into cash quicker, increasing liquidity.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-corp-5-1",
    "topicId": "corp",
    "subtopicId": "corp-5",
    "conceptId": "corp-5",
    "text": "According to MM Proposition I (without taxes), the value of a firm is:",
    "options": [
      "Independent of its capital structure.",
      "Maximized when using 100% debt.",
      "Minimized when using 100% equity."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Modigliani-Miller Proposition I without taxes states that in perfect markets, the value of a firm is independent of how it is financed (its capital structure).",
    "difficulty": 4,
    "errorTags": ["Conceptual gap"]
  },

  // EQUITY INVESTMENTS
  {
    "id": "q-equity-1-1",
    "topicId": "equity",
    "subtopicId": "equity-1",
    "conceptId": "equity-1",
    "text": "An investor places a limit order to buy 100 shares of stock at $50.00 when the current market price is $52.00. This order will:",
    "options": [
      "Execute immediately at $52.00.",
      "Execute only if the market price falls to $50.00 or below.",
      "Be cancelled automatically at the end of the day."
    ],
    "correctAnswerIndex": 1,
    "explanation": "A limit buy order specifies the maximum price the buyer is willing to pay. It will only execute at the limit price ($50.00) or lower.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-equity-2-1",
    "topicId": "equity",
    "subtopicId": "equity-2",
    "conceptId": "equity-2",
    "text": "Which of the following index weighting methods requires periodic rebalancing to account for stock splits?",
    "options": [
      "Price-weighted index.",
      "Value-weighted index.",
      "Equal-weighted index."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A price-weighted index must adjust its divisor whenever a stock split occurs to prevent the index value from changing artificially.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-equity-4-1",
    "topicId": "equity",
    "subtopicId": "equity-4",
    "conceptId": "equity-4",
    "text": "Which of the following equity securities represents an ownership interest in a company but does not carry voting rights?",
    "options": [
      "Common stock.",
      "Preferred stock.",
      "American Depositary Receipts (ADRs)."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Preferred stock represents equity ownership and has priority for dividends, but typically does not carry voting rights.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-equity-5-1",
    "topicId": "equity",
    "subtopicId": "equity-5",
    "conceptId": "equity-5",
    "text": "An industry characterized by low barriers to entry, high competition, and zero economic profits in the long run is best classified as:",
    "options": [
      "An oligopoly.",
      "Monopolistic competition.",
      "A monopoly."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Monopolistic competition features many firms, low barriers to entry, product differentiation, and zero economic profits in the long run.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },

  // FIXED INCOME
  {
    "id": "q-fi-1-1",
    "topicId": "fi",
    "subtopicId": "fi-1",
    "conceptId": "fi-1",
    "text": "The contract that describes the key features of a bond, including covenants and security provisions, is known as the bond's:",
    "options": [
      "Prospectus.",
      "Indenture.",
      "Offering memorandum."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The bond indenture is the legal and binding contract between the bond issuer and the bondholders.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fi-2-1",
    "topicId": "fi",
    "subtopicId": "fi-2",
    "conceptId": "fi-2",
    "text": "Which of the following is a primary market transaction for a fixed-income security?",
    "options": [
      "A broker executing a buy order for a corporate bond on an exchange.",
      "An investment bank selling newly issued bonds to institutional investors.",
      "A retail investor purchasing a government bond from another retail investor."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Primary markets deal with the creation and issuance of new securities. The sale of newly issued bonds by an underwriting investment bank is a primary market activity.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-fi-6-1",
    "topicId": "fi",
    "subtopicId": "fi-6",
    "conceptId": "fi-6",
    "text": "When performing credit analysis, which of the 'Four Cs' refers to the borrower's operating efficiency and competitive position?",
    "options": [
      "Capacity.",
      "Character.",
      "Collateral."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Capacity refers to the borrower's ability to pay obligations on time, which is analyzed through competitive position, industry structure, and operating efficiency.",
    "difficulty": 3,
    "errorTags": ["Conceptual gap"]
  },

  // PORTFOLIO MANAGEMENT
  {
    "id": "q-port-1-1",
    "topicId": "port",
    "subtopicId": "port-1",
    "conceptId": "port-1",
    "text": "The portfolio perspective asserts that the risk of an individual asset should be evaluated based on:",
    "options": [
      "Its individual standard deviation.",
      "Its contribution to the risk of a diversified portfolio.",
      "Its historical beta value only."
    ],
    "correctAnswerIndex": 1,
    "explanation": "The portfolio perspective maintains that what matters is how an asset's risk contributes to a diversified portfolio's overall risk.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  },
  {
    "id": "q-port-4-1",
    "topicId": "port",
    "subtopicId": "port-4",
    "conceptId": "port-4",
    "text": "In the portfolio management process, the document that outlines the client's investment objectives, constraints, and guidelines is called the:",
    "options": [
      "Investment Policy Statement (IPS).",
      "Strategic Asset Allocation (SAA).",
      "Prospectus."
    ],
    "correctAnswerIndex": 0,
    "explanation": "The Investment Policy Statement (IPS) is the foundational document governing client-manager relations, outlining objectives and constraints.",
    "difficulty": 2,
    "errorTags": ["Conceptual gap"]
  }
];

// Algorithmic Generator for Quantitative CFA Level I style questions
function generateQuantitativeQuestions() {
  const generated = [];
  let idCounter = 1;

  // 1. QUANTITATIVE METHODS - TVM (quant-1)
  // Scale to 120 TVM questions (compounding, PV, FV, annuities)
  for (let i = 0; i < 120; i++) {
    const pv = 10000 + (i * 1250);
    const rate = 3 + (i % 10); // 3% to 12%
    const years = 2 + (i % 8); // 2 to 9 years
    const compoundings = [1, 2, 4, 12];
    const compounding = compoundings[i % 4];
    const compText = compounding === 1 ? "annually" : compounding === 2 ? "semi-annually" : compounding === 4 ? "quarterly" : "monthly";
    
    const mRate = (rate / 100) / compounding;
    const periods = years * compounding;
    const fv = pv * Math.pow(1 + mRate, periods);
    const fvText = fv.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    const distractor1 = (pv * Math.pow(1 + (rate / 100), years)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const distractor2 = (pv * (1 + (rate / 100) * years)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const options = [`$${fvText}`, `$${distractor1}`, `$${distractor2}`];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(`$${fvText}`);

    generated.push({
      "id": `q-gen-quant-1-${idCounter++}`,
      "topicId": "quant",
      "subtopicId": "quant-1",
      "conceptId": "quant-1",
      "text": `An investor places $${pv.toLocaleString()} into a high-yield account earning a nominal interest rate of ${rate}% per year, compounded ${compText}. What is the value of this account at the end of ${years} years?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Use the Future Value formula with compounding periods: FV = PV * (1 + r/m)^(n*m). Here, PV = $${pv.toLocaleString()}, r = ${rate}%, m = ${compounding} (${compText}), and n = ${years} years. FV = $${pv.toLocaleString()} * (1 + ${rate / 100}/${compounding})^(${years * compounding}) = $${fvText}.`,
      "difficulty": 3 + (i % 3),
      "errorTags": ["Calculation mistake"]
    });
  }

  // 2. QUANTITATIVE METHODS - Descriptive Data (quant-2)
  // NEW: Geometric vs Arithmetic vs Harmonic Means (110 questions)
  for (let i = 0; i < 110; i++) {
    const r1 = 2 + (i % 6); // 2% to 7%
    const r2 = 6 + (i % 8); // 6% to 13%
    const r3 = -4 + (i % 12); // -4% to 7%

    const arith = (r1 + r2 + r3) / 3;
    const geom = (Math.pow((1 + r1/100) * (1 + r2/100) * (1 + r3/100), 1/3) - 1) * 100;
    
    const geomText = geom.toFixed(2) + "%";
    const arithText = arith.toFixed(2) + "%";
    const distractor = (geom * 0.95).toFixed(2) + "%";

    const options = [geomText, arithText, distractor];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(geomText);

    generated.push({
      "id": `q-gen-quant-2-${idCounter++}`,
      "topicId": "quant",
      "subtopicId": "quant-2",
      "conceptId": "quant-2",
      "text": `A mutual fund reports annual returns over a 3-year period of: ${r1}%, ${r2}%, and ${r3}%. What is the geometric mean annual return of the fund over this period?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Geometric Mean Return = [(1 + R1) * (1 + R2) * (1 + R3)]^(1/3) - 1. Here, GM = [(1 + 0.0${r1 >= 0 ? r1 : '0'}) * (1 + 0.0${r2}) * (1 ${r3 >= 0 ? '+' : '-'} 0.0${Math.abs(r3)})]^(1/3) - 1 = ${geomText}. The arithmetic mean is ${arithText}, which always exceeds or equals the geometric mean.`,
      "difficulty": 3 + (i % 2),
      "errorTags": ["Calculation mistake"]
    });
  }

  // 3. QUANTITATIVE METHODS - Probability (quant-3)
  // Scale to 110 probability questions
  for (let i = 0; i < 110; i++) {
    const pA = 20 + (i * 0.5) % 60; // 20% to 80%
    const pB = 30 + ((i * 1.5) % 45); // 30% to 75%
    const independent = (i % 2 === 0);
    
    let pAB = 0;
    if (independent) {
      pAB = Math.round((pA / 100) * (pB / 100) * 100);
    } else {
      pAB = Math.round(((pA / 100) * (pB / 100) * 0.7) * 100);
    }

    const pAorB = pA + pB - pAB;
    const options = [`${pAorB}%`, `${pA + pB}%`, `${Math.round(pA + pB - (pA * pB / 100))}%`];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(`${pAorB}%`);

    generated.push({
      "id": `q-gen-quant-3-${idCounter++}`,
      "topicId": "quant",
      "subtopicId": "quant-3",
      "conceptId": "quant-3",
      "text": `If the probability of event A is ${pA}%, the probability of event B is ${pB}%, and the joint probability of both events occurring is ${pAB}%, what is the probability that either event A or event B occurs?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `By the Addition Rule for probability: P(A or B) = P(A) + P(B) - P(AB). Substituting the given values: ${pA}% + ${pB}% - ${pAB}% = ${pAorB}%.`,
      "difficulty": 2 + (i % 3),
      "errorTags": ["Calculation mistake"]
    });
  }

  // 4. QUANTITATIVE METHODS - Distributions / Roy's Safety First (quant-4)
  // Scale to 110 Safety First questions
  for (let i = 0; i < 110; i++) {
    const target = 2 + (i % 5); // 2% to 6%
    const expReturn = 8 + (i % 10);
    const stdDev = 6 + (i % 12);
    
    const sfr = (expReturn - target) / stdDev;
    const sfrText = sfr.toFixed(2);
    
    const distractor1 = ((expReturn + target) / stdDev).toFixed(2);
    const distractor2 = ((expReturn - target) / (stdDev * 1.2)).toFixed(2);

    const options = [sfrText, distractor1, distractor2];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(sfrText);

    generated.push({
      "id": `q-gen-quant-4-${idCounter++}`,
      "topicId": "quant",
      "subtopicId": "quant-4",
      "conceptId": "quant-4",
      "text": `An institutional investor requires a minimum threshold return of ${target}%. A portfolio manager proposes a strategy with an expected annual return of ${expReturn}% and a standard deviation of ${stdDev}%. What is Roy's Safety-First Ratio for this portfolio?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Roy's Safety-First Ratio (SFRatio) is calculated as: (Expected Return - Threshold Return) / Standard Deviation. SFRatio = (${expReturn}% - ${target}%) / ${stdDev}% = ${sfrText}.`,
      "difficulty": 3 + (i % 3),
      "errorTags": ["Calculation mistake"]
    });
  }

  // 5. QUANTITATIVE METHODS - Linear Regression (quant-7)
  // Scale to 110 Regression analysis questions
  for (let i = 0; i < 110; i++) {
    const r2 = 0.40 + ((i % 50) * 0.01); // 0.40 to 0.90
    const totalSumSquares = 500 + (i * 20);
    
    const expSquares = totalSumSquares * r2;
    const resSquares = totalSumSquares - expSquares;

    const r2Text = (r2 * 100).toFixed(1) + "%";
    const expText = expSquares.toFixed(1);
    const resText = resSquares.toFixed(1);

    const options = [r2Text, ((1 - r2) * 100).toFixed(1) + "%", (r2 * 80).toFixed(1) + "%"];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(r2Text);

    generated.push({
      "id": `q-gen-quant-7-${idCounter++}`,
      "topicId": "quant",
      "subtopicId": "quant-7",
      "conceptId": "quant-7",
      "text": `In a simple linear regression analysis, the Sum of Squared Regression (SSR) is calculated to be ${expText} and the Sum of Squared Errors (SSE) is ${resText}. What is the coefficient of determination (R-squared) for this model?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Total Sum of Squares (SST) = SSR + SSE. SST = ${expText} + ${resText} = ${totalSumSquares.toFixed(1)}. R-squared = SSR / SST = ${expText} / ${totalSumSquares.toFixed(1)} = ${r2Text}.`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 6. ECONOMICS - Exchange Rates (econ-5)
  // NEW: Currency Cross-Rates and spreads (110 questions)
  for (let i = 0; i < 110; i++) {
    const usdEur = 0.85 + (i % 20) * 0.01; // 0.85 to 1.04
    const gbpUsd = 1.20 + (i % 15) * 0.01; // 1.20 to 1.34

    // Cross rate GBP/EUR = GBP/USD * USD/EUR
    const gbpEur = gbpUsd * usdEur;
    const crossText = gbpEur.toFixed(4);

    const distractor1 = (gbpUsd / usdEur).toFixed(4);
    const distractor2 = (usdEur / gbpUsd).toFixed(4);

    const options = [crossText, distractor1, distractor2];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(crossText);

    generated.push({
      "id": `q-gen-econ-5-${idCounter++}`,
      "topicId": "econ",
      "subtopicId": "econ-5",
      "conceptId": "econ-5",
      "text": `The spot exchange rate for USD/EUR is ${usdEur.toFixed(4)} (meaning 1 USD = ${usdEur.toFixed(4)} EUR) and the exchange rate for GBP/USD is ${gbpUsd.toFixed(4)} (meaning 1 GBP = ${gbpUsd.toFixed(4)} USD). Calculate the cross rate for GBP/EUR.`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Cross-rate GBP/EUR is computed by multiplying the rates: GBP/EUR = GBP/USD * USD/EUR. GBP/EUR = ${gbpUsd.toFixed(4)} * ${usdEur.toFixed(4)} = ${crossText}.`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 7. FSA - Margins (fsa-3)
  // Scale to 110 Income Statement margin questions
  for (let i = 0; i < 110; i++) {
    const revenue = 1000000 + (i * 50000);
    const cogs = revenue * (0.45 + (i % 5) * 0.05); // 45% to 65% COGS
    const sgAndA = revenue * 0.15;
    
    const grossProfit = revenue - cogs;
    const operatingProfit = grossProfit - sgAndA;
    const operatingMargin = (operatingProfit / revenue) * 100;
    const opMarginText = operatingMargin.toFixed(1) + "%";

    const options = [opMarginText, ((grossProfit / revenue) * 100).toFixed(1) + "%", ((sgAndA / revenue) * 100).toFixed(1) + "%"];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(opMarginText);

    generated.push({
      "id": `q-gen-fsa-3-${idCounter++}`,
      "topicId": "fsa",
      "subtopicId": "fsa-3",
      "conceptId": "fsa-3",
      "text": `A firm reports the following figures: Revenue of $${revenue.toLocaleString()}, Cost of Goods Sold (COGS) of $${cogs.toLocaleString()}, and SG&A expenses of $${sgAndA.toLocaleString()}. Calculate the firm's Operating Profit Margin.`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Gross Profit = Revenue - COGS = $${grossProfit.toLocaleString()}. Operating Profit = Gross Profit - SG&A = $${operatingProfit.toLocaleString()}. Operating Profit Margin = Operating Profit / Revenue = $${operatingProfit.toLocaleString()} / $${revenue.toLocaleString()} = ${opMarginText}.`,
      "difficulty": 3,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 8. FSA - Ratios (fsa-6)
  // Scale to 110 Financial Ratios questions
  for (let i = 0; i < 110; i++) {
    const currentLiab = 200000 + (i * 10000);
    const cash = currentLiab * (0.2 + (i % 4) * 0.1); // 20% to 50%
    const receivables = currentLiab * (0.4 + (i % 3) * 0.15); // 40% to 70%
    const inventory = currentLiab * (0.6 + (i % 5) * 0.1); // 60% to 100%
    
    const quickRatio = (cash + receivables) / currentLiab;
    const quickText = quickRatio.toFixed(2);

    const currentRatio = ((cash + receivables + inventory) / currentLiab).toFixed(2);
    const cashRatio = (cash / currentLiab).toFixed(2);

    const options = [quickText, currentRatio, cashRatio];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(quickText);

    generated.push({
      "id": `q-gen-fsa-6-${idCounter++}`,
      "topicId": "fsa",
      "subtopicId": "fsa-6",
      "conceptId": "fsa-6",
      "text": `A firm's balance sheet lists: Cash = $${cash.toLocaleString()}, Accounts Receivable = $${receivables.toLocaleString()}, Inventory = $${inventory.toLocaleString()}, and Current Liabilities = $${currentLiab.toLocaleString()}. What is the Quick Ratio for this firm?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Quick Ratio = (Cash + Short-term Investments + Accounts Receivable) / Current Liabilities. Quick Ratio = ($${cash.toLocaleString()} + $${receivables.toLocaleString()}) / $${currentLiab.toLocaleString()} = ${quickText}. Note: Inventory is excluded because it is less liquid.`,
      "difficulty": 3,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 9. FSA - Inventories (fsa-7)
  // NEW: FIFO vs LIFO cost allocations (110 questions)
  for (let i = 0; i < 110; i++) {
    const begQty = 100;
    const begCost = 10 + (i % 5); // $10 to $14
    
    const purchQty = 200;
    const purchCost = begCost + 2 + (i % 4); // rising prices
    
    const salesQty = 180;
    
    // COGS LIFO: 180 units from purchase at purchCost
    const lifoCogs = salesQty * purchCost;
    // COGS FIFO: 100 units from begCost + 80 units from purchCost
    const fifoCogs = (begQty * begCost) + ((salesQty - begQty) * purchCost);

    const fifoText = "$" + fifoCogs.toLocaleString();
    const lifoText = "$" + lifoCogs.toLocaleString();
    const distractor = "$" + ((begQty * begCost) + (purchQty * purchCost) - fifoCogs).toLocaleString();

    const options = [fifoText, lifoText, distractor];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(fifoText);

    generated.push({
      "id": `q-gen-fsa-7-${idCounter++}`,
      "topicId": "fsa",
      "subtopicId": "fsa-7",
      "conceptId": "fsa-7",
      "text": `A business begins the month with ${begQty} units in inventory valued at $${begCost} each. During the month, it purchases ${purchQty} units at $${purchCost} each. It subsequently sells ${salesQty} units. Using the FIFO inventory valuation method, what is the Cost of Goods Sold (COGS) for the month?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `FIFO (First-In, First-Out) assumes the oldest units are sold first. COGS = (${begQty} units * $${begCost}) + (${salesQty - begQty} units * $${purchCost}) = $${begQty * begCost} + $${(salesQty - begQty) * purchCost} = ${fifoText}. (LIFO COGS would be ${lifoText}).`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 10. CORPORATE ISSUERS - NPV/IRR (corp-2)
  // Scale to 110 NPV questions
  for (let i = 0; i < 110; i++) {
    const cost = 100000 + (i * 5000);
    const cashFlow = cost * (0.35 + (i % 4) * 0.05);
    const years = 4;
    const wacc = 8 + (i % 5);

    let pvOfFlows = 0;
    const r = wacc / 100;
    for (let t = 1; t <= years; t++) {
      pvOfFlows += cashFlow / Math.pow(1 + r, t);
    }
    const npv = -cost + pvOfFlows;
    const npvText = "$" + npv.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const wrongNpv1 = (-cost + (cashFlow * years)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const wrongNpv2 = (pvOfFlows).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const options = [npvText, `$${wrongNpv1}`, `$${wrongNpv2}`];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(npvText);

    generated.push({
      "id": `q-gen-corp-2-${idCounter++}`,
      "topicId": "corp",
      "subtopicId": "corp-2",
      "conceptId": "corp-2",
      "text": `A company is evaluating a capital project with an initial cash outlay of $${cost.toLocaleString()} and expected annual year-end cash inflows of $${cashFlow.toLocaleString()} for the next ${years} years. If the cost of capital (WACC) is ${wacc}%, what is the Net Present Value (NPV) of the project?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `NPV = -Initial Outlay + Sum(CF_t / (1 + r)^t). Given Outlay = $${cost.toLocaleString()}, CF = $${cashFlow.toLocaleString()}, r = ${wacc}%, and t = 1 to ${years}. PV of inflows = $${pvOfFlows.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. NPV = -$${cost.toLocaleString()} + $${pvOfFlows.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} = ${npvText}.`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 11. CORPORATE ISSUERS - Cost of Capital (corp-4)
  // Scale to 120 WACC questions
  for (let i = 0; i < 120; i++) {
    const debtWeight = 20 + (i * 1.5) % 55;
    const equityWeight = 100 - debtWeight;
    const preTaxDebtCost = 4.0 + (i % 8) * 0.5;
    const equityCost = 8 + (i % 12) * 0.7;
    const taxRate = 20 + (i % 5) * 5;

    const afterTaxDebt = preTaxDebtCost * (1 - taxRate / 100);
    const wacc = (debtWeight / 100) * afterTaxDebt + (equityWeight / 100) * equityCost;
    const waccText = wacc.toFixed(2) + "%";

    const waccNoTax = ((debtWeight / 100) * preTaxDebtCost + (equityWeight / 100) * equityCost).toFixed(2) + "%";
    const waccTaxEquity = ((debtWeight / 100) * afterTaxDebt + (equityWeight / 100) * equityCost * (1 - taxRate / 100)).toFixed(2) + "%";

    const options = [waccText, waccNoTax, waccTaxEquity];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(waccText);

    generated.push({
      "id": `q-gen-corp-4-${idCounter++}`,
      "topicId": "corp",
      "subtopicId": "corp-4",
      "conceptId": "corp-4",
      "text": `A corporate issuer has a capital structure financed with ${debtWeight}% debt and ${equityWeight}% equity. The firm's pre-tax cost of debt is ${preTaxDebtCost}%, its cost of equity is ${equityCost}%, and its marginal tax rate is ${taxRate}%. What is the firm's Weighted Average Cost of Capital (WACC)?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `WACC = (Wd * Kd * (1 - T)) + (We * Ke). Wd = ${debtWeight}%, We = ${equityWeight}%, Kd = ${preTaxDebtCost}%, Ke = ${equityCost}%, T = ${taxRate}%. After-tax cost of debt = ${preTaxDebtCost}% * (1 - 0.${taxRate}) = ${afterTaxDebt.toFixed(2)}%. WACC = (0.${debtWeight} * ${afterTaxDebt.toFixed(2)}%) + (0.${equityWeight} * ${equityCost}%) = ${waccText}.`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 12. EQUITY - Equity Valuation (equity-6)
  // Scale to 120 Gordon Growth Model questions
  for (let i = 0; i < 120; i++) {
    const d0 = 1.0 + (i * 0.08);
    const growth = 2 + (i % 6);
    const required = growth + 4 + (i % 6);
    
    const d1 = d0 * (1 + growth / 100);
    const value = d1 / ((required - growth) / 100);
    const valueText = "$" + value.toFixed(2);

    const valNoGrow = (d0 / ((required - growth) / 100)).toFixed(2);
    const valPlus = (d1 / ((required + growth) / 100)).toFixed(2);

    const options = [valueText, `$${valNoGrow}`, `$${valPlus}`];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(valueText);

    generated.push({
      "id": `q-gen-equity-6-${idCounter++}`,
      "topicId": "equity",
      "subtopicId": "equity-6",
      "conceptId": "equity-6",
      "text": `A common stock recently paid a dividend of $${d0.toFixed(2)}. Dividends are expected to grow at a constant rate of ${growth}% indefinitely. If the required rate of return is ${required}%, what is the intrinsic value of the stock using the Gordon Growth Model?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Gordon Growth Model: V0 = D1 / (k - g), where D1 = D0 * (1 + g). Given D0 = $${d0.toFixed(2)}, g = ${growth}%, and k = ${required}%. D1 = $${d0.toFixed(2)} * (1 + 0.0${growth}) = $${d1.toFixed(4)}. V0 = $${d1.toFixed(4)} / (0.${required} - 0.0${growth}) = ${valueText}.`,
      "difficulty": 4,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 13. FIXED INCOME - Fixed-Income Valuation (fi-3)
  // Scale to 120 Bond pricing questions
  for (let i = 0; i < 120; i++) {
    const par = 1000;
    const couponRate = 4 + (i % 6);
    const yieldToMat = 3 + (i % 8);
    const years = 5 + (i % 11);
    
    const c = par * (couponRate / 100);
    const y = yieldToMat / 100;
    let price = 0;
    for (let t = 1; t <= years; t++) {
      price += c / Math.pow(1 + y, t);
    }
    price += par / Math.pow(1 + y, years);
    const priceText = "$" + price.toFixed(2);

    const distractor1 = (par - (couponRate - yieldToMat) * years * 10).toFixed(2);
    const distractor2 = (par + (couponRate - yieldToMat) * years * 10).toFixed(2);

    const options = [priceText, `$${distractor1}`, `$${distractor2}`];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(priceText);

    generated.push({
      "id": `q-gen-fi-3-${idCounter++}`,
      "topicId": "fi",
      "subtopicId": "fi-3",
      "conceptId": "fi-3",
      "text": `Calculate the price of a $${par} par value annual coupon bond with a coupon rate of ${couponRate}%, maturing in ${years} years, if the market's required yield to maturity is ${yieldToMat}%.`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Price of bond = Sum of discounted coupon cash flows + discounted par value. Coupon payment = ${couponRate}% of $1000 = $${c}. Price = Sum(t=1 to ${years})[$${c} / (1 + 0.0${yieldToMat})^t] + $1000 / (1 + 0.0${yieldToMat})^${years} = ${priceText}.`,
      "difficulty": 3 + (i % 2),
      "errorTags": ["Calculation mistake"]
    });
  }

  // 14. FIXED INCOME - Duration & Convexity Risk (fi-5)
  // Scale to 120 Duration questions
  for (let i = 0; i < 120; i++) {
    const duration = 4.5 + (i * 0.05);
    const convexity = 30 + (i * 1.5);
    const bpChange = 50 + (i * 5);
    const direction = i % 2 === 0 ? "increase" : "decrease";
    const deltaY = (bpChange / 10000) * (direction === "increase" ? 1 : -1);

    const durEffect = -duration * deltaY;
    const convEffect = 0.5 * convexity * Math.pow(deltaY, 2);
    const pctChange = (durEffect + convEffect) * 100;
    const pctChangeText = pctChange.toFixed(3) + "%";

    const pctNoConv = (durEffect * 100).toFixed(3) + "%";
    const pctWrongSign = ((duration * deltaY + convEffect) * 100).toFixed(3) + "%";

    const options = [pctChangeText, pctNoConv, pctWrongSign];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(pctChangeText);

    generated.push({
      "id": `q-gen-fi-5-${idCounter++}`,
      "topicId": "fi",
      "subtopicId": "fi-5",
      "conceptId": "fi-5",
      "text": `A corporate bond has a modified duration of ${duration.toFixed(2)} and a convexity of ${convexity.toFixed(1)}. If interest rates ${direction} by ${bpChange} basis points, what is the estimated percentage change in the bond's price?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Price Change % ≈ -Duration * (delta Y) + 0.5 * Convexity * (delta Y)^2. \nDelta Y = ${deltaY > 0 ? "+" : ""}${deltaY}. \nDuration effect = -${duration.toFixed(2)} * (${deltaY}) = ${(durEffect * 100).toFixed(3)}%. \nConvexity effect = 0.5 * ${convexity.toFixed(1)} * (${deltaY})^2 = ${(convEffect * 100).toFixed(3)}%. \nTotal price change = ${(pctChange).toFixed(3)}%.`,
      "difficulty": 5,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 15. FIXED INCOME - Credit Metrics (fi-6)
  // NEW: Interest coverage / Debt leverage (110 questions)
  for (let i = 0; i < 110; i++) {
    const debt = 5000000 + (i * 250000);
    const ebitda = 1000000 + (i % 6) * 100000;
    
    // Leverage ratio = Total Debt / EBITDA
    const leverage = debt / ebitda;
    const leverageText = leverage.toFixed(2) + "x";

    const distractor1 = (leverage * 0.8).toFixed(2) + "x";
    const distractor2 = (leverage * 1.2).toFixed(2) + "x";

    const options = [leverageText, distractor1, distractor2];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(leverageText);

    generated.push({
      "id": `q-gen-fi-6-${idCounter++}`,
      "topicId": "fi",
      "subtopicId": "fi-6",
      "conceptId": "fi-6",
      "text": `A corporate borrower has total outstanding debt of $${debt.toLocaleString()} and reports an EBITDA of $${ebitda.toLocaleString()}. In evaluating the issuer's credit risk, what is the Debt-to-EBITDA leverage ratio?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `Debt-to-EBITDA ratio is calculated as: Total Debt / EBITDA. Debt-to-EBITDA = $${debt.toLocaleString()} / $${ebitda.toLocaleString()} = ${leverageText}. A higher leverage ratio represents elevated default risk.`,
      "difficulty": 3,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 16. DERIVATIVES - Option Payoffs (derivatives-2)
  // NEW: Call/Put Payoffs (110 questions)
  for (let i = 0; i < 110; i++) {
    const strike = 40 + (i % 15) * 5; // $40 to $110
    const finalPrice = strike + (i % 2 === 0 ? 8 : -8);
    const isCall = (i % 4 < 2);
    
    let payoff = 0;
    let payoffText = "";
    if (isCall) {
      payoff = Math.max(0, finalPrice - strike);
    } else {
      payoff = Math.max(0, strike - finalPrice);
    }
    payoffText = "$" + payoff.toFixed(2);

    const dist1 = "$" + Math.max(0, isCall ? strike - finalPrice : finalPrice - strike).toFixed(2);
    const dist2 = "$" + (strike + finalPrice).toFixed(2);

    const options = [payoffText, dist1, dist2];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(payoffText);

    generated.push({
      "id": `q-gen-derivatives-2-${idCounter++}`,
      "topicId": "derivatives",
      "subtopicId": "derivatives-2",
      "conceptId": "derivatives-2",
      "text": `An investor holds a European ${isCall ? 'call' : 'put'} option with an exercise price of $${strike}. At expiration, the underlying asset trades at $${finalPrice}. What is the payoff of the option to the investor at expiration?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `For a Call: Payoff = Max(0, S_t - X). For a Put: Payoff = Max(0, X - S_t). Here, S_t = $${finalPrice} and X = $${strike}. Payoff = ${payoffText}.`,
      "difficulty": 3,
      "errorTags": ["Calculation mistake"]
    });
  }

  // 17. PORTFOLIO MANAGEMENT - CAPM (port-3)
  // Scale to 120 CAPM questions
  for (let i = 0; i < 120; i++) {
    const beta = 0.6 + (i * 0.015);
    const rf = 2.0 + (i % 6) * 0.4;
    const market = 7.0 + (i % 9) * 0.6;
    
    const expReturn = rf + beta * (market - rf);
    const expReturnText = expReturn.toFixed(2) + "%";

    const distractor1 = (rf + beta * market).toFixed(2) + "%";
    const distractor2 = (beta * (market - rf)).toFixed(2) + "%";

    const options = [expReturnText, distractor1, distractor2];
    const optionsShuffled = [...options];
    const ansIndex = i % 3;
    const temp = optionsShuffled[0];
    optionsShuffled[0] = optionsShuffled[ansIndex];
    optionsShuffled[ansIndex] = temp;
    const correctIndex = optionsShuffled.indexOf(expReturnText);

    generated.push({
      "id": `q-gen-port-3-${idCounter++}`,
      "topicId": "port",
      "subtopicId": "port-3",
      "conceptId": "port-3",
      "text": `According to the Capital Asset Pricing Model (CAPM), what is the expected return of an asset with a beta of ${beta.toFixed(2)}, if the risk-free rate is ${rf.toFixed(1)}% and the expected return on the market is ${market.toFixed(2)}%?`,
      "options": optionsShuffled,
      "correctAnswerIndex": correctIndex,
      "explanation": `CAPM Expected Return: E(Ri) = Rf + Beta * [E(Rm) - Rf]. Given Rf = ${rf.toFixed(1)}%, Beta = ${beta.toFixed(2)}, and E(Rm) = ${market.toFixed(2)}%. E(Ri) = ${rf.toFixed(1)}% + ${beta.toFixed(2)} * (${market.toFixed(2)}% - ${rf.toFixed(1)}%) = ${expReturnText}.`,
      "difficulty": 3 + (i % 2),
      "errorTags": ["Calculation mistake"]
    });
  }

  return generated;
}

// Main generation flow
const allGenerated = generateQuantitativeQuestions();
const totalQuestions = [...staticQuestions, ...allGenerated];

console.log(`Generated ${allGenerated.length} quantitative questions.`);
console.log(`Static questions: ${staticQuestions.length}`);
console.log(`Total database size: ${totalQuestions.length}`);

// Write file
const filePath = path.resolve('/home/catch/Desktop/adaptive-cfa-level-i-learning-system (1)/src/data/curated_questions.json');
fs.writeFileSync(filePath, JSON.stringify(totalQuestions, null, 2), 'utf-8');
console.log(`Successfully compiled massive question bank to: ${filePath}`);
