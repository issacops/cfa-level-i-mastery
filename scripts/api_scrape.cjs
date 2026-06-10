const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'src', 'data', 'api_questions.json');
const CURATED = path.join(__dirname, '..', 'src', 'data', 'curated_questions.json');
const LOGF = path.join(__dirname, '..', 'api_scrape.log');
const CREDS = { email: 'issaciconnect@gmail.com', password: '?+w5yT6yX%M7Rw%' };

const TOPICS = [
  { id:'ethics', cid:1654 },{ id:'quant', cid:1645 },{ id:'econ', cid:1646 },
  { id:'fsa', cid:1648 },{ id:'corp', cid:1647 },{ id:'equity', cid:1649 },
  { id:'fi', cid:1650 },{ id:'deriv', cid:1651 },{ id:'alt', cid:1652 },{ id:'port', cid:1653 },
];

const SUBTOPIC_KW = [
  ['ethics and trust','ethics-1'],['code of ethics','ethics-2'],['guidance for standards','ethics-3'],
  ['gips','ethics-4'],['ethics application','ethics-4'],
  ['rates and returns','quant-1'],['time value of money','quant-1'],['statistical measures','quant-2'],
  ['organiz','quant-2'],['describing','quant-2'],['probability trees','quant-3'],['probability concepts','quant-3'],
  ['conditional','quant-3'],['portfolio mathematics','quant-3'],['simulation','quant-4'],
  ['estimation and inference','quant-5'],['sampling','quant-5'],['hypothesis test','quant-6'],
  ['parametric','quant-6'],['regression','quant-7'],['big data','quant-2'],
  ['firm and market','econ-1'],['market structure','econ-1'],['business cycle','econ-2'],
  ['fiscal','econ-3'],['monetary policy','econ-3'],['geopolitic','econ-3'],
  ['international trade','econ-4'],['capital flows','econ-5'],['exchange rate','econ-5'],['fx market','econ-5'],
  ['introduction to financial statement','fsa-1'],['financial reporting','fsa-2'],['financial statement modeling','fsa-1'],
  ['income statement','fsa-3'],['balance sheet','fsa-4'],['cash flow','fsa-5'],
  ['financial analysis technique','fsa-6'],['financial reporting quality','fsa-6'],['inventor','fsa-7'],
  ['long-term asset','fsa-8'],['income tax','fsa-9'],['liabilit','fsa-10'],
  ['organizational form','corp-1'],['corporate issuer feature','corp-1'],['ownership','corp-1'],
  ['investor','corp-1'],['stakeholder','corp-1'],['corporate governance','corp-1'],
  ['working capital','corp-3'],['capital investment','corp-2'],['capital allocation','corp-2'],
  ['capital structure','corp-5'],['cost of capital','corp-4'],['business model','corp-5'],
  ['market organization','equity-1'],['security market index','equity-2'],['market efficien','equity-3'],
  ['overview of equity','equity-4'],['company analysis','equity-5'],['industry','equity-5'],
  ['forecasting','equity-5'],['equity valu','equity-6'],
  ['fixed-income instrument','fi-1'],['fixed-income cash flow','fi-1'],['fixed-income issuance','fi-2'],
  ['fixed-income market','fi-2'],['fixed-income bond valuation','fi-3'],
  ['yield and yield spread','fi-3'],['term structure','fi-3'],
  ['interest rate risk','fi-5'],['bond duration','fi-5'],['bond convexity','fi-5'],
  ['curve-based','fi-5'],['credit risk','fi-6'],['credit analys','fi-6'],
  ['securitiz','fi-4'],['asset-backed','fi-4'],['mortgage-backed','fi-4'],
  ['derivative instrument','deriv-1'],['derivative market','deriv-1'],['forward commitment','deriv-1'],
  ['contingent claim','deriv-1'],['derivative benefit','deriv-1'],['arbitrage','deriv-2'],['replication','deriv-2'],
  ['pricing and valuation','deriv-2'],['option replic','deriv-3'],['put-call','deriv-3'],['binomial','deriv-2'],
  ['alternative investment','alt-1'],['private capital','alt-1'],['real estate','alt-1'],
  ['infrastructure','alt-1'],['natural resource','alt-1'],['hedge fund','alt-1'],['digital asset','alt-1'],
  ['portfolio risk and return','port-2'],['portfolio management','port-1'],
  ['portfolio planning','port-4'],['behavioral bias','port-4'],['risk management','port-3'],
];

function log(msg){const ts=new Date().toISOString();const l=`[${ts}] ${msg}`;console.log(l);fs.appendFileSync(LOGF,l+'\n');}
function dt(tid,name){const l=name.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim();const s=[...SUBTOPIC_KW].sort((a,b)=>b[0].length-a[0].length);for(const[kw,sid]of s)if(l.includes(kw))return sid;return`${tid}-1`;}
function sh(h){if(!h)return'';return h.replace(/<p[^>]*>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\\n/g,'\n').replace(/\\"/g,'"').replace(/\n{3,}/g,'\n\n').trim();}

async function doLogin(page){log('Logging in...');await page.goto('https://learn.cfainstitute.org/',{waitUntil:'networkidle',timeout:20000}).catch(()=>{});await page.waitForTimeout(3000);const e=page.getByRole('textbox',{name:'Email Address'});if(await e.isVisible({timeout:3000}).catch(()=>false)){await e.fill(CREDS.email);await page.waitForTimeout(300);await page.getByRole('button',{name:'Continue'}).click();await page.waitForTimeout(5000);}const p=page.getByRole('textbox',{name:'Password'});if(await p.isVisible({timeout:5000}).catch(()=>false)){await p.fill(CREDS.password);await page.waitForTimeout(300);await page.getByRole('button',{name:'Sign in'}).click();await page.waitForTimeout(10000);}await page.waitForTimeout(3000);log(page.url().includes('login')||page.url().includes('b2c')?'Login may have failed':'Logged in!');}

function parseItems(items,topicId,moduleName){
  const qs=[],mn=moduleName.replace(/[^a-z0-9\s]/gi,'').trim();
  for(const i of items){
    const e=i.entry;if(!e||!e.itemBody)continue;
    const q=sh(e.itemBody);if(!q||q.length<5)continue;
    const d=e.interactionData;
    let ch=[],ci=-1;

    // MCQ: has choices array
    if(d&&d.choices&&d.choices.length>0){
      ch=d.choices.sort((a,b)=>(a.position||0)-(b.position||0)).map(c=>sh(c.itemBody));
      if(e.scoringData&&e.scoringData.value)ci=d.choices.findIndex(c=>c.id===e.scoringData.value);
    }
    // Numeric: has value but no choices
    else if(d&&d.value!==undefined){
      ch=[String(d.value)];
      ci=0;
    }
    // Essay: rich text editor, no choices
    else {
      ch=['(essay response)'];
      ci=0;
    }

    let ex='';if(e.feedback)ex=sh(e.feedback.neutral||e.feedback.positive||e.feedback.negative||'');else if(e.answerFeedback)ex=sh(e.answerFeedback.neutral||e.answerFeedback.positive||e.answerFeedback.negative||'');
    if(ex.match(/^[A-C] is correct/)){const d=ex.indexOf('.');if(d>0)ex=ex.substring(d+1).trim();}
    const sid=dt(topicId,mn),sn=mn.replace(/[^a-z0-9]+/gi,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').toLowerCase();
    qs.push({id:`q-api-${topicId}-${sn}-${qs.length+1}`,topicId,subtopicId:sid,conceptId:sid,text:q,options:ch,correctAnswerIndex:ci>=0?ci:0,explanation:ex,difficulty:3,source:'cfai-les-api'});
  }
  return qs;
}

async function main(){
  log('=== CFA LES API Scraper v4 ===');
  let allQuestions = [];

  const browser=await chromium.launch({
    headless:true,
    args:[
      '--no-sandbox','--disable-gpu','--disable-dev-shm-usage',
      '--disable-extensions','--disable-component-extensions-with-background-pages',
      '--disable-background-networking','--disable-sync',
    ],
  });
  const context=await browser.newContext();
  const page=await context.newPage();

  // Session capture storage
  let sessionQueue = [];

  // Catch-all route for insproserv traffic (includes iframe requests)
  await page.route('**/*', async (route) => {
    const url = route.request().url();
    if (url.includes('insproserv') && url.includes('/api/') && url.includes('/sessions/') && url.endsWith('/-')) {
      try {
        const response = await route.fetch();
        if (response.status() === 200) {
          const body = await response.text();
          if (body.length > 500) sessionQueue.push(body);
        }
        await route.fulfill({ response });
        return;
      } catch(e) {}
    }
    await route.continue();
  });

  await doLogin(page);

  // Load existing curated state
  let curated = [];
  try { curated = JSON.parse(fs.readFileSync(CURATED, 'utf8')); } catch(e) {}
  let globalIds = new Set(curated.map(q => q.id));

  // Count LES-only questions per topic (for skip decisions)
  const lesCounts = {};
  curated.filter(q => q.source && q.source.startsWith('cfai-les')).forEach(q => {
    lesCounts[q.topicId] = (lesCounts[q.topicId] || 0) + 1;
  });
  // Also track total for logging
  const existingCounts = {};
  curated.forEach(q => { existingCounts[q.topicId] = (existingCounts[q.topicId] || 0) + 1; });

  // Expected LES counts per topic
  const EXPECTED = {
    ethics: 243, quant: 212, econ: 141, fsa: 337, corp: 83,
    equity: 298, fi: 217, deriv: 113, alt: 102, port: 212,
  };

  log(`Existing IDs: ${globalIds.size} | LES: ${JSON.stringify(lesCounts)} | Total: ${JSON.stringify(existingCounts)}`);

  for (const topic of TOPICS) {
    // SKIP fully-covered topics — use LES-only count for accuracy
    const current = existingCounts[topic.id] || 0;
    const lesCurrent = lesCounts[topic.id] || 0;
    const expected = EXPECTED[topic.id] || 999;
    if (lesCurrent >= expected * 0.95) {
      log(`\n=== ${topic.id} (course ${topic.cid}) === SKIP (LES ${lesCurrent}/${expected})`);
      continue;
    }
    log(`\n=== ${topic.id} (course ${topic.cid}) === (LES ${lesCurrent}/${expected}, total ${current})`);
    await new Promise(r => setTimeout(r, 1500));

    // Navigate to practice page
    sessionQueue = []; // reset for this topic
    await page.goto(`https://learn.cfainstitute.org/courses/${topic.cid}/external_tools/261`, { waitUntil: 'networkidle', timeout: 25000 }).catch(()=>{});
    await page.waitForTimeout(6000);

    // Dismiss dialogs
    try{const cb=page.locator('dialog input[type="checkbox"]').first();if(await cb.isVisible({timeout:1000}).catch(()=>false))await cb.click();const cl=page.locator('dialog button:has-text("Close")');if(await cl.isVisible({timeout:1000}).catch(()=>false))await cl.click();}catch(e){}

    // Parse modules from iframe UI
    const frame = page.frames().find(f => f.url().includes('insproserv'));
    if (!frame) { log('  No iframe'); continue; }

    const body = await frame.locator('body').innerText({ timeout: 5000 }).catch(() => '');
    const modules = [];
    for (const m of body.matchAll(/Module\s+(\d+):\s+(.+?)\s*\n\s*(\d+)\s+Total Questions/g))
      modules.push({ name: m[2].trim(), count: parseInt(m[3]) });

    if (!modules.length) { log('  No modules found'); continue; }
    log(`  ${modules.length} modules`);

    let topicNew = 0;

    for (let mi = 0; mi < modules.length; mi++) {
      const mod = modules[mi];
      await new Promise(r => setTimeout(r, 2000));

      // Click Resume
      const frame = page.frames().find(f => f.url().includes('insproserv'));
      if (!frame) continue;
      const btns = await frame.locator('button:has-text("Resume")').all();
      if (mi >= btns.length) continue;

      await btns[mi].scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await btns[mi].click({ force: true });
      await page.waitForTimeout(5000);

      // Check if new session data was captured
      const sessionBody = sessionQueue[sessionQueue.length - 1];
      if (!sessionBody) { log(`  ${mod.name}: no session captured`); continue; }

      let sd;
      try { sd = JSON.parse(sessionBody); } catch(e) { log(`  ${mod.name}: parse fail`); continue; }
      if (!sd.items || !sd.metadata) { log(`  ${mod.name}: no items`); continue; }

      const qs = parseItems(sd.items, topic.id, mod.name);
      const newQs = qs.filter(q => !globalIds.has(q.id));
      newQs.forEach(q => globalIds.add(q.id));
      allQuestions.push(...newQs);
      topicNew += newQs.length;
      lesCounts[topic.id] = (lesCounts[topic.id] || 0) + newQs.length;
      existingCounts[topic.id] = (existingCounts[topic.id] || 0) + newQs.length;

      log(`  ${mod.name}: ${newQs.length} new / ${qs.length} total (${mod.count} expected)`);
      fs.writeFileSync(OUT, JSON.stringify(allQuestions, null, 2));

      // Back to practice page for next module
      if (mi < modules.length - 1) {
        sessionQueue = [];
        await page.goto(`https://learn.cfainstitute.org/courses/${topic.cid}/external_tools/261`, { waitUntil: 'networkidle', timeout: 25000 }).catch(()=>{});
        await page.waitForTimeout(5000);
        try{const cb=page.locator('dialog input[type="checkbox"]').first();if(await cb.isVisible({timeout:1000}).catch(()=>false))await cb.click();const cl=page.locator('dialog button:has-text("Close")');if(await cl.isVisible({timeout:1000}).catch(()=>false))await cl.click();}catch(e){}
      }
    }
    log(`  TOPIC: ${topicNew} new`);
  }

  log(`\n=== DONE: ${allQuestions.length} new ===`);

  // Merge into curated (re-read for latest state, including any external additions)
  const cur = JSON.parse(fs.readFileSync(CURATED,'utf8'));
  const existingIds = new Set(cur.map(q=>q.id));
  const merged = [...cur, ...allQuestions.filter(q=>!existingIds.has(q.id))];
  fs.writeFileSync(CURATED, JSON.stringify(merged, null, 2));
  
  const bt = {};
  merged.forEach(q => { bt[q.topicId] = (bt[q.topicId] || 0) + 1; });
  log(`Merged: ${merged.length} | ${JSON.stringify(bt)}`);
  await browser.close();
}
main().catch(err => { log(`FATAL: ${err.message}`); console.error(err.stack); process.exit(1); });
