const fs = require('fs');
const path = require('path');

const PDF_DIR = '/tmp/cfa_qbanks';
const OUTPUT = path.join(__dirname, '..', '..', 'src', 'data', 'curated_questions.json');

function normalize(s) {
  return s.replace(/\s+/g, ' ').replace(/T he /g, 'The ').replace(/ i s /g, ' is ').trim();
}

function detectTopic(blockText) {
  const text = normalize(blockText).toLowerCase();

  // Check volume number first (CFA reference)
  const vm = text.match(/vol\s*ume?\s*(\d+)/i);
  if (vm) {
    const v = parseInt(vm[1]);
    if (v === 1) return 'quant';
    if (v === 2) return 'econ';
    if (v === 3) return 'fsa';
    if (v === 4) return 'corp';
    if (v === 5) return 'equity';
  }

  // Keyword fallback from CFA references
  if (text.includes('ethical') || text.includes('standard of professional') || text.includes('code of ethic') || text.includes('gips')) return 'ethics';
  if (text.includes('hypothesis') || text.includes('probabilit') || text.includes('sampling') || text.includes('regression') || text.includes('time value') || text.includes('tvm') || text.includes('organizing') || text.includes('describing')) return 'quant';
  if (text.includes('aggregate output') || text.includes('gdp deflator') || text.includes('monetary') || text.includes('fiscal') || text.includes('currency') || text.includes('international trade') || text.includes('business cycle') || text.includes('geopolitic') || text.includes('market structure') || text.includes('exchange rate')) return 'econ';
  if (text.includes('financial reporting') || text.includes('financial statement') || text.includes('income statement') || text.includes('balance sheet') || text.includes('cash flow') || text.includes('inventories') || text.includes('long-lived') || text.includes('long liv') || text.includes('income tax') || text.includes('non-current') || text.includes('depreciation')) return 'fsa';
  if (text.includes('corporate') || text.includes('capital budgeting') || text.includes('working capital') || text.includes('cost of capital') || text.includes('capital structure') || text.includes('npv') || text.includes('irr') || text.includes('merger') || text.includes('acquisition')) return 'corp';
  if (text.includes('equity') || text.includes('market organization') || text.includes('market efficien') || text.includes('market indice') || text.includes('industry & company') || text.includes('valuation') || text.includes('dividend discount') || text.includes('gordon growth')) return 'equity';
  if (text.includes('fixed income') || text.includes('bond') || text.includes('duration') || text.includes('credit analysis') || text.includes('asset-backed') || text.includes('yield') || text.includes('convexity')) return 'fi';
  if (text.includes('derivative') || text.includes('option') || text.includes('future') || text.includes('swap') || text.includes('forward') || text.includes('put-call')) return 'deriv';
  if (text.includes('alternative')) return 'alt';
  if (text.includes('portfolio') || text.includes('risk management') || text.includes('capm') || text.includes('investment policy') || text.includes('ips')) return 'port';

  // Question text content-based fallback
  const qText = text.split(/\n/).filter(l => l.length > 20)[0] || '';
  if (qText.includes('gips') || qText.includes('cfa institut') || qText.includes('code of ethics') || qText.includes('standard of professional') || qText.includes('charterholder')) return 'ethics';
  if (qText.includes('hypothesis') || qText.includes('regression') || qText.includes('confidence interval') || qText.includes('standard error') || qText.includes('t-') || qText.includes('z-') || qText.includes('p-value') || qText.includes('corr')) return 'quant';
  if (qText.includes('gdp') || qText.includes('inflation') || qText.includes('unemployment') || qText.includes('price level') || qText.includes('aggregate') || qText.includes('exchange rate') || qText.includes('currency') || qText.includes('fiscal') || qText.includes('monetary') || qText.includes('comparative advantage') || qText.includes('absolute advantage')) return 'econ';
  if (qText.includes('cash flow') || qText.includes('depreciation') || qText.includes('eps') || qText.includes('diluted') || qText.includes('inventory') || qText.includes('balance sheet') || qText.includes('income statement') || qText.includes('financial') || qText.includes('ifrs') || qText.includes('gaap') || qText.includes('deferred tax') || qText.includes('write-down')) return 'fsa';
  if (qText.includes('npv') || qText.includes('irr') || qText.includes('wacc') || qText.includes('merger') || qText.includes('m&a') || qText.includes('working capital') || qText.includes('liquidity') || qText.includes('solvency') || qText.includes('credit')) return 'corp';
  if (qText.includes('portfolio') || qText.includes('capm') || qText.includes('risk aversion') || qText.includes('asset allocat') || qText.includes('investment policy') || qText.includes('ips')) return 'port';
  if (qText.includes('equity') || qText.includes('dividend') || qText.includes('p/e') || qText.includes('efficient market') || qText.includes('etf') || qText.includes('index fund')) return 'equity';
  if (qText.includes('bond') || qText.includes('yield') || qText.includes('duration') || qText.includes('convexity') || qText.includes('ytm') || qText.includes('coupon')) return 'fi';
  if (qText.includes('option') || qText.includes('future') || qText.includes('swap') || qText.includes('forward contract') || qText.includes('derivative') || qText.includes('put-call')) return 'deriv';

  return 'unknown';
}

function parseAnalystPrep(text, mockNum) {
  const questions = [];
  // Remove form feed characters and normalize whitespace
  const cleaned = text.replace(/\f/g, '\n');
  const lines = cleaned.split('\n');

  // Find all Q.N line positions
  const qStarts = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^Q\.(\d+)\s+/.test(lines[i])) {
      qStarts.push(i);
    }
  }

  for (let qi = 0; qi < qStarts.length; qi++) {
    const startLine = qStarts[qi];
    const endLine = (qi + 1 < qStarts.length) ? qStarts[qi + 1] : lines.length;

    const block = lines.slice(startLine, endLine);
    const fullBlockText = block.join('\n');

    // Extract question number and text
    const qMatch = block[0].match(/^Q\.(\d+)\s+(.+)/);
    if (!qMatch) continue;
    const qNum = parseInt(qMatch[1]);
    let qText = normalize(qMatch[2]);

    // Collect options
    const options = [];
    for (const line of block) {
      const trimmed = line.trim();
      const optMatch = line.match(/^\s+([A-C])\.\s+(.+)/);
      if (optMatch && options.length < 3) {
        options.push(normalize(optMatch[2]));
      }
    }
    if (options.length !== 3) continue;

    // Find answer
    let correctAnswer = -1;
    let explanation = '';
    let foundAnswer = false;
    for (const line of block) {
      const t = normalize(line);
      const ansMatch = t.match(/^the correct answer is\s+([A-C])/i);
      if (ansMatch) {
        correctAnswer = ansMatch[1].charCodeAt(0) - 65;
        explanation = t.substring(ansMatch[0].length).trim();
        foundAnswer = true;
      } else if (foundAnswer && t && !/^CFA Level 1/i.test(t) && !/^(A |B |C )/i.test(t) && !/^\d+$/i.test(t) && !/^©/i.test(t)) {
        explanation += ' ' + t;
      }
    }
    if (correctAnswer < 0) continue;

    // Clean up explanation - remove "A is incorrect/B is incorrect" type text and page numbers
    explanation = explanation.replace(/\s+/g, ' ').trim();

    // Detect topic
    const topicId = detectTopic(fullBlockText);

    questions.push({
      id: `q-ap-mock${mockNum}-${qNum}`,
      topicId,
      subtopicId: `${topicId}-1`,
      conceptId: `${topicId}-1`,
      text: qText,
      options,
      correctAnswerIndex: correctAnswer,
      explanation,
      difficulty: 3,
      source: `analystprep-mock-${mockNum}`,
    });
  }

  return questions;
}

function main() {
  console.log('=== CFA Question PDF Parser ===\n');

  let existing = [];
  if (fs.existsSync(OUTPUT)) {
    existing = JSON.parse(fs.readFileSync(OUTPUT, 'utf8'));
    console.log(`Existing curated questions: ${existing.length}`);
  }

  const allQuestions = [];

  for (let mockNum = 1; mockNum <= 5; mockNum++) {
    const mockPath = path.join(PDF_DIR, `zriveapp_mock${mockNum}.txt`);
    if (fs.existsSync(mockPath)) {
      const text = fs.readFileSync(mockPath, 'utf8');
      const qs = parseAnalystPrep(text, mockNum);
      console.log(`AnalystPrep Mock ${mockNum}: ${qs.length} questions`);
      const byTopic = {};
      qs.forEach(q => { byTopic[q.topicId] = (byTopic[q.topicId] || 0) + 1; });
      Object.entries(byTopic).sort().forEach(([k, v]) => console.log(`    ${k}: ${v}`));
      allQuestions.push(...qs);
    }
  }

  console.log(`\nTotal new questions: ${allQuestions.length}`);

  const existingIds = new Set(existing.map(q => q.id));
  const newUnique = allQuestions.filter(q => !existingIds.has(q.id));
  console.log(`Unique new: ${newUnique.length}`);

  const merged = [...existing, ...newUnique];
  fs.writeFileSync(OUTPUT, JSON.stringify(merged, null, 2));
  console.log(`Total: ${merged.length} → ${OUTPUT}\n`);

  const byTopic = {};
  merged.forEach(q => { byTopic[q.topicId] = (byTopic[q.topicId] || 0) + 1; });
  console.log('Topic distribution:');
  Object.entries(byTopic).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${k}: ${v}`));
}

main();
