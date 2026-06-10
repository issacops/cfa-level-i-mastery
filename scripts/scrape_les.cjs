const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'src', 'data', 'les_scraped.json');
const PROG = path.join(__dirname, '..', 'scrape_state.json');
const LOGF = path.join(__dirname, '..', 'scrape.log');

const BASE = 'https://learn.cfainstitute.org';
const CREDS = { email: 'issaciconnect@gmail.com', password: '?+w5yT6yX%M7Rw%' };

const TOPICS = [
  { id:'ethics', name:'Ethical and Professional Standards', cid:1654 },
  { id:'quant',  name:'Quantitative Methods', cid:1645 },
  { id:'econ',   name:'Economics', cid:1646 },
  { id:'fsa',    name:'Financial Statement Analysis', cid:1648 },
  { id:'corp',   name:'Corporate Issuers', cid:1647 },
  { id:'equity', name:'Equity', cid:1649 },
  { id:'fi',     name:'Fixed Income', cid:1650 },
  { id:'deriv',  name:'Derivatives', cid:1651 },
  { id:'alt',    name:'Alternative Investments', cid:1652 },
  { id:'port',   name:'Portfolio Management', cid:1653 },
];

const SUBTOPIC_KW = [
  ['ethics and trust','ethics-1'],['code of ethics','ethics-2'],['guidance for standards','ethics-3'],
  ['gips','ethics-4'],['ethics application','ethics-4'],
  ['rates and returns','quant-1'],['time value of money','quant-1'],['tvm','quant-1'],
  ['statistical measures','quant-2'],['organiz','quant-2'],['describing','quant-2'],
  ['probability trees','quant-3'],['probability concepts','quant-3'],['conditional','quant-3'],
  ['portfolio mathematics','quant-3'],['simulation','quant-4'],
  ['estimation and inference','quant-5'],['sampling','quant-5'],['hypothesis test','quant-6'],
  ['parametric','quant-6'],['regression','quant-7'],['big data','quant-2'],
  ['firm and market','econ-1'],['market structure','econ-1'],['business cycle','econ-2'],
  ['fiscal','econ-3'],['monetary policy','econ-3'],['geopolitic','econ-3'],
  ['international trade','econ-4'],['capital flows','econ-5'],['exchange rate','econ-5'],
  ['fx market','econ-5'],
  ['introduction to financial statement','fsa-1'],
  ['financial reporting','fsa-2'],['financial statement modeling','fsa-1'],
  ['income statement','fsa-3'],['analyzing income','fsa-3'],
  ['balance sheet','fsa-4'],['analyzing balance','fsa-4'],
  ['cash flow','fsa-5'],
  ['financial analysis technique','fsa-6'],['financial reporting quality','fsa-6'],
  ['inventor','fsa-7'],['long-term asset','fsa-8'],['long lived','fsa-8'],
  ['income tax','fsa-9'],['liabilit','fsa-10'],
  ['organizational form','corp-1'],['corporate issuer feature','corp-1'],['ownership','corp-1'],
  ['investor','corp-1'],['stakeholder','corp-1'],
  ['corporate governance','corp-1'],['working capital','corp-3'],
  ['capital investment','corp-2'],['capital allocation','corp-2'],
  ['capital structure','corp-5'],['cost of capital','corp-4'],['business model','corp-5'],
  ['market organization','equity-1'],['market structure','equity-1'],
  ['security market index','equity-2'],['market efficien','equity-3'],
  ['overview of equity','equity-4'],['company analysis','equity-5'],
  ['industry','equity-5'],['forecasting','equity-5'],
  ['equity valu','equity-6'],['fixed-income instrument','fi-1'],
  ['fixed-income cash flow','fi-1'],['fixed-income issuance','fi-2'],
  ['fixed-income market','fi-2'],['fixed-income bond','fi-3'],
  ['yield and yield spread','fi-3'],['term structure','fi-3'],
  ['interest rate risk','fi-5'],['bond duration','fi-5'],['bond convexity','fi-5'],
  ['curve-based','fi-5'],['credit risk','fi-6'],['credit analys','fi-6'],
  ['securitiz','fi-4'],['asset-backed','fi-4'],['mortgage-backed','fi-4'],
  ['derivative instrument','deriv-1'],['derivative market','deriv-1'],
  ['forward commitment','deriv-1'],['contingent claim','deriv-1'],
  ['derivative benefit','deriv-1'],['arbitrage','deriv-2'],['replication','deriv-2'],
  ['pricing and valuation of forward','deriv-2'],['pricing and valuation of future','deriv-2'],
  ['pricing and valuation of interest rate','deriv-2'],['pricing and valuation of option','deriv-2'],
  ['option replic','deriv-3'],['put-call','deriv-3'],['binomial','deriv-2'],
  ['alternative investment','alt-1'],['alternative investment performance','alt-1'],
  ['private capital','alt-1'],['real estate','alt-1'],['infrastructure','alt-1'],
  ['natural resource','alt-1'],['hedge fund','alt-1'],['digital asset','alt-1'],
  ['portfolio risk and return','port-2'],['portfolio management','port-1'],
  ['portfolio planning','port-4'],['behavioral bias','port-4'],['risk management','port-3'],
];

function log(msg) {
  const ts = new Date().toISOString(); const l = `[${ts}] ${msg}`;
  console.log(l); fs.appendFileSync(LOGF, l + '\n');
}
function L(f,d){try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){return d}}
function S(f,d){fs.writeFileSync(f,JSON.stringify(d,null,2))}

function detectSubtopic(tid, name) {
  const lower = name.toLowerCase().replace(/[^a-z0-9\s]/g,'').trim();
  const sorted = [...SUBTOPIC_KW].sort((a,b)=>b[0].length-a[0].length);
  for (const [kw,sid] of sorted) if (lower.includes(kw)) return sid;
  return `${tid}-1`;
}

function extract(fb) {
  if (!fb||fb.length<30) return null;

  // Determine correct answer index (case-insensitive — LES uses "Correct answer:" now)
  let ci = -1;
  if (/your answer is correct/i.test(fb)) {
    ci = 0;  // We always select option A (index 0)
  } else {
    const ca = fb.match(/correct answer:\s*\n?\s*([A-C])\./i);
    if (ca) ci = ca[1].charCodeAt(0) - 65;
  }
  if (ci < 0) return null;

  // Question text (case-insensitive for answer markers)
  let qt='';
  const qm=fb.match(/\d+Multiple Choice.+?\n\n(.+?)(?:\n\n\s*(?:incorrect answer|correct answer|your answer))/is);
  if(qm)qt=qm[1].replace(/\n/g,' ').trim();

  // Options (skip Correct Answer:, Incorrect answer:, and Not Selected lines)
  const opts=[],seen=new Set();
  for(const l of fb.split('\n')){
    const m=l.trim().match(/^([A-C])\.\s+(.+)/);
    if(m&&!/incorrect answer|correct answer|not selected/i.test(l)&&!seen.has(m[1])){
      seen.add(m[1]);opts.push(m[2].trim());
    }
  }

  // Explanation — look for either "Feedback" heading or "Correct Answer Feedback:" / "Incorrect Answer Feedback:"
  let expl='';
  const fbIdx = fb.search(/\ncorrect answer feedback:|\nincorrect answer feedback:|\nfeedback\n/i);
  if(fbIdx>=0){
    const match = fb.match(/\n(correct answer feedback:|incorrect answer feedback:|Feedback\n)/i);
    const start = fbIdx + (match ? match[0].length : 10);
    let r = fb.substring(start);
    const ei = r.search(/\n\n(?:next|previous|retake|results|\d+Multiple)/i);
    expl = (ei>=0?r.substring(0,ei):r).replace(/\n/g,' ').trim();
    // Clean up trailing fragments
    expl = expl.replace(/\s+(?:next question|retake|skip question)$/i, '').trim();
  }
  return{qt,opts,ci,expl};
}

async function doLogin(page) {
  log('Logging in...');
  await page.goto('https://learn.cfainstitute.org/',{waitUntil:'networkidle',timeout:20000}).catch(()=>{});
  await page.waitForTimeout(3000);
  const e=page.getByRole('textbox',{name:'Email Address'});
  if(await e.isVisible({timeout:3000}).catch(()=>false)){
    await e.fill(CREDS.email); await page.waitForTimeout(300);
    await page.getByRole('button',{name:'Continue'}).click();
    await page.waitForTimeout(5000);
  }
  const p=page.getByRole('textbox',{name:'Password'});
  if(await p.isVisible({timeout:5000}).catch(()=>false)){
    await p.fill(CREDS.password); await page.waitForTimeout(300);
    await page.getByRole('button',{name:'Sign in'}).click();
    await page.waitForTimeout(10000);
  }
  await page.waitForTimeout(3000);
  log(page.url().includes('login')||page.url().includes('b2c')?'Login may have failed':'Logged in!');
}

async function dismissDialogs(page) {
  await page.waitForTimeout(500);
  for(let a=0;a<3;a++){
    try{
      const cb=page.locator('dialog input[type="checkbox"]').first();
      if(await cb.isVisible({timeout:500}).catch(()=>false)){await cb.click();await page.waitForTimeout(200);}
      const cl=page.locator('dialog button:has-text("Close"),dialog button:has-text("Dismiss")').first();
      if(await cl.isVisible({timeout:500}).catch(()=>false)){await cl.click();await page.waitForTimeout(500);}
    }catch(e){}
  }
}

async function doModule(context,topic,modIdx) {
  let page=context.pages()[0]||await context.newPage();
  const purl=`${BASE}/courses/${topic.cid}/external_tools/261`;

  // Navigate and prepare
  try{await page.goto(purl,{waitUntil:'networkidle',timeout:25000});}catch(e){
    page=context.pages()[0]||await context.newPage();
    await page.goto(purl,{waitUntil:'networkidle',timeout:25000}).catch(()=>{});
  }
  await page.waitForTimeout(2000);
  page=context.pages()[0]||page;
  await dismissDialogs(page);

  // Login check
  if(page.url().includes('login')||page.url().includes('b2c')){
    await doLogin(page);
    try{await page.goto(purl,{waitUntil:'networkidle',timeout:25000});}catch(e){}
    await page.waitForTimeout(2000);
    page=context.pages()[0]||page;
    await dismissDialogs(page);
  }

  // Get iframe
  let frame=page.frames().find(f=>f.url().includes('insproserv'));
  if(!frame){await page.waitForTimeout(4000);frame=page.frames().find(f=>f.url().includes('insproserv'));}
  if(!frame)return[];

  // Parse modules
  const body=await frame.locator('body').innerText({timeout:4000}).catch(()=>'');
  const modules=[];
  for(const m of body.matchAll(/Module\s+(\d+):\s+(.+?)\s+(\d+)\s+Total Questions/g))
    modules.push({num:parseInt(m[1]),name:m[2].trim(),count:parseInt(m[3])});
  if(modules.length===0||modIdx>=modules.length)return[];
  const mod=modules[modIdx], modName=mod.name;

  // Scroll module into view
  const rBtns=await frame.locator('button:has-text("Resume")').all();
  if(rBtns.length>0){
    const target=Math.min(modIdx,rBtns.length-1);
    try{await rBtns[target].scrollIntoViewIfNeeded();await page.waitForTimeout(500);}catch(e){}
  }

  // Click button — unified Take/Continue/Resume list preserves DOM order
  const allBtns = await frame.locator('button:has-text("Take"), button:has-text("Continue"), button:has-text("Resume")').all();
  if (allBtns.length <= modIdx) {
    log(`    No button at ${modIdx} (found ${allBtns.length} total)`);
    return [];
  }
  await allBtns[modIdx].click({ force: true, timeout: 3000 });
  await page.waitForTimeout(2500);

  // Re-acquire iframe
  frame=page.frames().find(f=>f.url().includes('insproserv'));
  if(!frame){await page.waitForTimeout(3000);frame=page.frames().find(f=>f.url().includes('insproserv'));}
  if(!frame){log('    No iframe after click');return[];}

  // Check for quiz page
  let qt=await frame.locator('body').innerText({timeout:4000}).catch(()=>'');
  if(qt.includes('Loading')){await page.waitForTimeout(5000);qt=await frame.locator('body').innerText({timeout:4000}).catch(()=>'');}
  if(!qt.includes('Confirm Answer')&&!qt.includes('Next')){
    const bb=frame.locator('button:has-text("Begin"),button:has-text("Start")').first();
    if(await bb.isVisible({timeout:3000}).catch(()=>false)){
      await bb.click({force:true});await page.waitForTimeout(2000);
      frame=page.frames().find(f=>f.url().includes('insproserv'));
      if(!frame){await page.waitForTimeout(3000);frame=page.frames().find(f=>f.url().includes('insproserv'));}
    }else{
      log(`    Not on quiz: ${qt.substring(0,80)}`);return[];
    }
  }

  // Extract questions
  const questions=[];let fails=0,skipped=0,noAnswer=0;
  for(let qi=0;qi<mod.count+10;qi++){
    try{
      await page.waitForTimeout(200);
      let t=await frame.locator('body').innerText({timeout:3000}).catch(()=>'');
      if(!t){fails++;if(fails>4)break;await page.waitForTimeout(500);continue;}
      fails=0;
      if(t.includes('Results')||t.includes('Retake')||t.includes('Score'))break;

      if(t.includes('Confirm Answer')){
        let submitted = false;

        // Check if this is an essay/numeric question (no radio buttons)
        const allRadios = await frame.locator('input[type="radio"]').all();
        
        if (allRadios.length === 0) {
          // Essay/numeric question — skip it, can't extract MCQ-format data
          const skipBtn = frame.locator('button:has-text("Skip Question")');
          if (await skipBtn.isVisible({ timeout: 500 }).catch(() => false)) {
            await skipBtn.click({ force: true });
            await page.waitForTimeout(1000);
            t = await frame.locator('body').innerText({ timeout: 3000 }).catch(() => '');
            skipped++;
          }
        }

        if (allRadios.length > 0) {
        const isVignette = allRadios.length > 3; // 4+ radios = multiple question groups

        // --- Attempt 1: label click ---
        const lb=frame.locator('label[class*="radioInput"]').first();
        if(await lb.isVisible({timeout:300}).catch(()=>false)){
          await lb.click({force:true});
          await page.waitForTimeout(150);

          // Vignette: select first option in ALL remaining radio groups
          if (isVignette) {
            for (let r = 3; r < allRadios.length; r += 3) {
              try {
                await allRadios[r].check({ force: true });
                await page.waitForTimeout(80);
              } catch(e) {}
            }
          }

          // Wait for Confirm to become enabled
          const cf=frame.locator('button:has-text("Confirm")');
          try {
            await cf.waitFor({ state: 'attached', timeout: 2000 });
            if (await cf.isDisabled({ timeout: 500 }).catch(() => true)) {
              await frame.locator('button:has-text("Confirm"):not([disabled])').waitFor({ state: 'attached', timeout: 2000 });
            }
          } catch(e) {}
          await page.waitForTimeout(100);
          if(await cf.isVisible({timeout:500}).catch(()=>false)){await cf.click({force:true});await page.waitForTimeout(1200);}
          submitted = true;
        }

        t=await frame.locator('body').innerText({timeout:3000}).catch(()=>'');

        // --- Attempt 2: input.check + vignette aware ---
        if(submitted && t.includes('Confirm Answer')){
          await page.waitForTimeout(600);
          const radios = await frame.locator('input[type="radio"]').all();
          for (let r = 0; r < radios.length; r += 3) {
            try {
              await radios[r].check({ force: true });
              await page.waitForTimeout(100);
            } catch(e) {}
          }
          await page.waitForTimeout(400);
          const cf2 = frame.locator('button:has-text("Confirm")');
          const enabled = await cf2.isEnabled({ timeout: 2000 }).catch(() => false);
          if(enabled){ await cf2.click({force:true});await page.waitForTimeout(1200); }
          t=await frame.locator('body').innerText({timeout:3000}).catch(()=>'');
        }

        // --- Attempt 3: keyboard Tab-Space for ALL groups ---
        if(t.includes('Confirm Answer')){
          await page.waitForTimeout(300);
          await frame.locator('body').click({ position: { x: 10, y: 10 } });
          await page.waitForTimeout(200);
          const groups = isVignette ? Math.ceil(allRadios.length / 3) : 1;
          for (let g = 0; g < groups; g++) {
            await page.keyboard.press('Tab'); await page.waitForTimeout(100);
            await page.keyboard.press('Space'); await page.waitForTimeout(100);
          }
          await page.keyboard.press('Tab'); await page.waitForTimeout(100);
          await page.keyboard.press('Enter'); await page.waitForTimeout(600);
          t=await frame.locator('body').innerText({timeout:3000}).catch(()=>'');
        }
        } // end if (allRadios.length > 0)
      }

      // Extract questions from feedback (supports vignettes with multiple sub-questions)
      const extractedList = [];
      const blocks = t.split(/\n(?=\d+Multiple Choice)/);
      for (const block of blocks) {
        const ex = extract(block);
        if (ex && ex.ci >= 0 && ex.opts.length >= 2) extractedList.push(ex);
      }
      // Fallback: single extraction on full text
      if (extractedList.length === 0) {
        const ex = extract(t);
        if (ex && ex.ci >= 0 && ex.opts.length >= 2) extractedList.push(ex);
      }

      for (const ex of extractedList) {
        const sid=detectSubtopic(topic.id,modName);
        const sn=modName.replace(/[^a-z0-9]+/gi,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').toLowerCase();
        questions.push({
          id:`q-les-${topic.id}-${sn}-${questions.length+1}`,topicId:topic.id,subtopicId:sid,conceptId:sid,
          text:ex.qt,options:ex.opts.slice(0,3),correctAnswerIndex:ex.ci,explanation:ex.expl,
          difficulty:3,source:'cfai-les',
        });
      }
      if(extractedList.length > 0 && qi > 0 && qi % 25 === 0) log(`      ${questions.length}q...`);
      if (t.includes('Confirm Answer') && extractedList.length === 0) { skipped++; }
      else if (extractedList.length === 0 && !/correct answer|your answer is correct/i.test(t)) { noAnswer++; }

      // Try to advance. If no Next button AND no Results/Score, don't break — retry loop
      let nx=frame.locator('button:has-text("Next")').first();
      if(await nx.isVisible({timeout:3000}).catch(()=>false)){
        await nx.click({force:true});await page.waitForTimeout(250);
      }else{
        const ec=await frame.locator('body').innerText({timeout:2000}).catch(()=>'');
        if(ec.includes('Results')||ec.includes('Retake')||ec.includes('Score'))break;
        // If page still shows Confirm Answer, keep looping (submit retry will try again)
        if(!ec.includes('Confirm Answer')) break;
        await page.waitForTimeout(500);
      }
    }catch(e){fails++;if(fails>5)break;await page.waitForTimeout(500);}
  }
  if (skipped||noAnswer) log(`    health: saved=${questions.length} skipped=${skipped} noAnswer=${noAnswer}`);
  return questions;
}

// ─── Dedup-aware save ─────────────────────────────────────────────
let globalIds = new Set();

function saveQuestions(allQuestions) {
  // Filter out duplicates by ID
  const deduped = allQuestions.filter(q => {
    if (globalIds.has(q.id)) return false;
    globalIds.add(q.id);
    return true;
  });
  if (deduped.length < allQuestions.length) {
    log(`  Deduped ${allQuestions.length - deduped.length} duplicate questions`);
  }
  S(OUT, allQuestions); // save full list with IDs tracked
  return deduped;
}

async function main(){
  log('=== CFA LES Scraper v3 ===');

  // Load existing IDs from all sources to prevent duplicates
  const curatedPath = path.join(__dirname, '..', 'src', 'data', 'curated_questions.json');
  try {
    const curated = JSON.parse(fs.readFileSync(curatedPath, 'utf8'));
    curated.forEach(q => globalIds.add(q.id));
    log(`Loaded ${globalIds.size} existing IDs from curated_questions.json`);
  } catch(e) {}

  const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
  const context=await browser.newContext();
  let page=await context.newPage();

  await doLogin(page);
  const state=L(PROG,{done:[]});
  let all=L(OUT,[]);
  log(`Resume: ${all.length}q, ${state.done.length} modules done`);

  const interval=setInterval(()=>{
    const qs=L(OUT,[]),s=L(PROG,{done:[]}),bt={};
    qs.forEach(q=>{bt[q.topicId]=(bt[q.topicId]||0)+1});
    const e=Math.round((Date.now()-startTime)/60000);
    log(`STATUS[${e}m]: ${qs.length}q | ${s.done.length}mod | ${JSON.stringify(bt)}`);
  },300000);
  let startTime=Date.now();

  for(const topic of TOPICS){
    log(`\n=== ${topic.name} ===`);
    page=context.pages()[0]||await context.newPage();
    const purl=`${BASE}/courses/${topic.cid}/external_tools/261`;
    try{await page.goto(purl,{waitUntil:'networkidle',timeout:25000});}catch(e){
      page=context.pages()[0]||await context.newPage();
      await page.goto(purl,{waitUntil:'networkidle',timeout:25000}).catch(()=>{});
    }
    await page.waitForTimeout(3000);
    page=context.pages()[0]||page;
    await dismissDialogs(page);

    if(page.url().includes('login')||page.url().includes('b2c')){await doLogin(page);await page.goto(purl,{waitUntil:'networkidle',timeout:25000}).catch(()=>{});await page.waitForTimeout(3000);}

    let frame=page.frames().find(f=>f.url().includes('insproserv'));
    if(!frame){await page.waitForTimeout(4000);frame=page.frames().find(f=>f.url().includes('insproserv'));}
    if(!frame){log('  No quiz frame');continue;}

    const body=await frame.locator('body').innerText({timeout:4000}).catch(()=>'');
    const modules=[];
    for(const m of body.matchAll(/Module\s+(\d+):\s+(.+?)\s+(\d+)\s+Total Questions/g))
      modules.push({num:parseInt(m[1]),name:m[2].trim(),count:parseInt(m[3])});
    if(modules.length===0){log(`  No modules. ${body.substring(0,100)}`);continue;}

    const totalQ=modules.reduce((a,m)=>a+m.count,0);
    log(`  ${modules.length} modules, ${totalQ} total q: ${modules.map(m=>m.name+'('+m.count+')').join(' | ')}`);

    for(let mi=0;mi<modules.length;mi++){
      const key=`${topic.id}|mod${mi}`;
      if(state.done.includes(key))continue;
      const mod=modules[mi];
      process.stdout.write(`    ${mod.name}: `);
      const qs=await doModule(context,topic,mi);
      console.log(`${qs.length}q`);
      all.push(...qs);
      // Filter out any duplicates (IDs already in curated_questions.json or previously scraped)
      const before = all.length;
      all = all.filter(q => {
        if (globalIds.has(q.id)) return false;
        globalIds.add(q.id);
        return true;
      });
      if (all.length < before) log(`    Deduped ${before - all.length} questions`);
      S(OUT, all);
      // Only mark done if we got a reasonable extraction rate
      const rate = qs.length / mod.count;
      if (rate >= 0.5) {
        state.done.push(key);
      } else {
        log(`    Low rate: ${qs.length}/${mod.count} (${Math.round(rate*100)}%) — will retry later`);
      }
      S(PROG,state);
      await page.waitForTimeout(1000);
    }
  }
  clearInterval(interval);
  log(`\n=== DONE: ${all.length} questions ===`);
  await browser.close();
}
main().catch(err=>{log(`FATAL: ${err.message}`);console.error(err.stack);process.exit(1);});
