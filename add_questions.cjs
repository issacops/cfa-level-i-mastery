const fs = require('fs');

const path = './src/data/curated_questions.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

const newQuestions = [
  // Ethics
  {
    id: "q-ethics-add-1",
    topicId: "ethics",
    subtopicId: "ethics-1",
    conceptId: "ethics-1",
    text: "An analyst who is a CFA charterholder receives an investigative request from the CFA Institute Professional Conduct Program. The analyst refuses to cooperate, citing client confidentiality. Is this a violation?",
    options: [
      "No, client confidentiality is paramount and supersedes all other obligations.",
      "Yes, members must cooperate with PCP investigations, but they must also balance this with maintaining client confidentiality where legally required.",
      "Yes, PCP investigations explicitly supersede all client confidentiality rules."
    ],
    correctAnswerIndex: 1,
    explanation: "Standard VII(A) requires members to cooperate with PCP investigations. However, Standard III(E) Preservation of Confidentiality still applies if applicable law requires confidentiality. Members must navigate both but cannot outright refuse cooperation without a valid legal reason regarding confidentiality.",
    difficulty: 3,
    errorTags: ["Conceptual gap"]
  },
  {
    id: "q-ethics-add-2",
    topicId: "ethics",
    subtopicId: "ethics-3",
    conceptId: "ethics-3",
    text: "A portfolio manager uses a complex algorithmic model to manage client funds. She does not fully understand the technical details of the algorithm but relies on the firm's quant team who built it. Has she violated the Standards?",
    options: [
      "Yes, Standard V(A) Diligence and Reasonable Basis requires understanding the nature of quantitative models used.",
      "No, she can rely completely on the expertise of others within her firm without understanding the model.",
      "Yes, Standard III(C) Suitability requires her to personally build the models used for her clients."
    ],
    correctAnswerIndex: 0,
    explanation: "Under Standard V(A) Diligence and Reasonable Basis, members using quantitative models must understand the basic nature of the models, the inputs, and their limitations. While they don't need to be the expert who built it, they cannot use a 'black box' without understanding it.",
    difficulty: 3,
    errorTags: ["Conceptual gap"]
  },
  {
    id: "q-ethics-add-3",
    topicId: "ethics",
    subtopicId: "ethics-2",
    conceptId: "ethics-2",
    text: "A member is leaving her employer to start a competing firm. Before her departure, she memorizes the names and contact information of her top 10 clients so she can contact them after she leaves. Does this violate the Standards?",
    options: [
      "No, because she did not take any physical or electronic documents.",
      "Yes, because memorizing client information for the purpose of competing with the employer violates Standard IV(A) Loyalty.",
      "No, because she has a fundamental right to contact clients she personally served."
    ],
    correctAnswerIndex: 1,
    explanation: "Standard IV(A) Loyalty requires members to act for the benefit of their employer. Taking client lists, whether in physical form or by memorization, to compete with the employer is a violation.",
    difficulty: 2,
    errorTags: ["Conceptual gap"]
  },
  // Alternative Investments
  {
    id: "q-alt-add-1",
    topicId: "alt",
    subtopicId: "alt-1",
    conceptId: "alt-1",
    text: "Which of the following is most likely a characteristic of alternative investments compared to traditional investments?",
    options: [
      "Higher liquidity and more frequent pricing.",
      "Lower transparency and less regulatory oversight.",
      "Lower overall fees and expenses."
    ],
    correctAnswerIndex: 1,
    explanation: "Alternative investments generally have lower liquidity, lower transparency, less regulatory oversight, and higher fees compared to traditional investments like public stocks and bonds.",
    difficulty: 2,
    errorTags: ["Conceptual gap"]
  },
  {
    id: "q-alt-add-2",
    topicId: "alt",
    subtopicId: "alt-2",
    conceptId: "alt-2",
    text: "In a private equity fund, the mechanism that requires the general partner to return capital to limited partners if the GP has received more than their agreed-upon share of profits over the life of the fund is called a:",
    options: [
      "Hurdle rate.",
      "High-water mark.",
      "Clawback provision."
    ],
    correctAnswerIndex: 2,
    explanation: "A clawback provision ensures that the general partner returns any excess incentive fees received if the fund underperforms in later years, ensuring they only receive their agreed percentage of overall profits.",
    difficulty: 3,
    errorTags: ["Conceptual gap"]
  },
  {
    id: "q-alt-add-3",
    topicId: "alt",
    subtopicId: "alt-3",
    conceptId: "alt-3",
    text: "A hedge fund that attempts to exploit pricing discrepancies between convertible bonds and the underlying equity is employing which type of strategy?",
    options: [
      "Event-driven.",
      "Relative value.",
      "Macro."
    ],
    correctAnswerIndex: 1,
    explanation: "Convertible arbitrage is a type of relative value strategy, which seeks to profit from pricing discrepancies between related securities.",
    difficulty: 3,
    errorTags: ["Conceptual gap"]
  },
  {
    id: "q-alt-add-4",
    topicId: "alt",
    subtopicId: "alt-4",
    conceptId: "alt-4",
    text: "The return metric that is most appropriate for measuring the performance of a private equity fund is the:",
    options: [
      "Time-weighted rate of return.",
      "Internal rate of return (IRR).",
      "Holding period return."
    ],
    correctAnswerIndex: 1,
    explanation: "The Internal Rate of Return (IRR) is the primary return metric for private equity funds because it accounts for the timing and magnitude of cash flows, which are controlled by the general partner (unlike mutual funds where time-weighted return is preferred).",
    difficulty: 4,
    errorTags: ["Conceptual gap"]
  },
  // Portfolio Management
  {
    id: "q-port-add-1",
    topicId: "port",
    subtopicId: "port-2",
    conceptId: "port-2",
    text: "According to the Capital Asset Pricing Model (CAPM), what is the expected return of a stock with a beta of 1.2, assuming a risk-free rate of 3%, and an expected market return of 8%?",
    options: [
      "12.6%",
      "9.0%",
      "10.6%"
    ],
    correctAnswerIndex: 1,
    explanation: "CAPM formula: E(R) = Rf + Beta * (E(Rm) - Rf). Calculation: E(R) = 3% + 1.2 * (8% - 3%) = 3% + 1.2 * 5% = 3% + 6% = 9.0%.",
    difficulty: 4,
    errorTags: ["Calculation mistake"]
  },
  {
    id: "q-port-add-2",
    topicId: "port",
    subtopicId: "port-3",
    conceptId: "port-3",
    text: "Which of the following is a measure of downside risk?",
    options: [
      "Standard deviation.",
      "Value at Risk (VaR).",
      "Variance."
    ],
    correctAnswerIndex: 1,
    explanation: "Value at Risk (VaR) measures downside risk by estimating the minimum loss that would be expected a certain percentage of the time over a given period. Standard deviation and variance measure total volatility (both upside and downside).",
    difficulty: 2,
    errorTags: ["Conceptual gap"]
  }
];

data.push(...newQuestions);

fs.writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Successfully appended ' + newQuestions.length + ' questions to curated_questions.json');
