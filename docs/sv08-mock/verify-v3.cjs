const {chromium}=require(process.argv[2]||'playwright'),path=require('node:path');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/docs/sv08-mock/v3.html',{waitUntil:'networkidle'});
 for(const fw of ['135','152']){await page.locator('[data-framework="'+fw+'"]').click();
  if(await page.locator('#credit-total').textContent()!==fw)throw Error('Wrong credit total');
  for(let i=0;i<4;i++){await page.locator('.year-tabs button').nth(i).click();const result=await page.evaluate(({fw,i})=>{const content=document.querySelector('#semesters').textContent;return window.BCSE_CURRICULUM[fw].years[i].semesters.every(s=>[...s.required,...s.elective,...(s.note?[s.note]:[])].every(text=>content.includes(text)));},{fw,i});if(!result)throw Error('Missing source content '+fw+' '+i);}
 }
 await page.locator('[data-framework="135"]').click();await page.locator('.year-tabs button').first().click();
 await page.locator('.year-tabs button').first().focus();await page.keyboard.press('ArrowRight');if(await page.locator('.year-tabs button').nth(1).getAttribute('aria-selected')!=='true')throw Error('Keyboard failed');
 await page.locator('.year-tabs button').first().click();await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:path.join(__dirname,'v3-desktop.png'),fullPage:true});await page.screenshot({path:path.join(__dirname,'v3-first-screen.png')});await page.locator('#curriculum').screenshot({path:path.join(__dirname,'v3-curriculum.png')});
 const edges=await page.evaluate(()=>{const left=s=>Math.round(document.querySelector(s).getBoundingClientRect().left);return [left('.hero-copy'),left('.quick-label'),left('#curriculum .section-head'),left('#program .section-head'),left('.lab-grid')];});if(new Set(edges).size!==1)throw Error('Misaligned content edges '+edges);
 const columns=await page.evaluate(()=>{const rect=s=>document.querySelector(s).getBoundingClientRect();return Math.abs(rect('.hero-copy').width-rect('.visual').width)<2&&Math.abs(rect('.track-list').width-rect('.track-panel').width)<2;});if(!columns)throw Error('Unequal columns');
 for(const width of [320,390,768,1024,1440]){await page.setViewportSize({width,height:900});if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow '+width);}
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(__dirname,'v3-mobile.png'),fullPage:true});
 for(const fw of ['135','152']){
  await page.goto('http://127.0.0.1:8088/docs/sv08-mock/curriculum-'+fw+'.html',{waitUntil:'networkidle'});
  if(await page.locator('.cf-term').count()!==8)throw Error('Not 8 semesters '+fw);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Full curriculum mobile overflow '+fw);
  await page.setViewportSize({width:1600,height:1000});
  const color=await page.locator('.cf-header').evaluate(el=>getComputedStyle(el).color);console.log(fw+' text color:',color);
  await page.screenshot({path:path.join(__dirname,'v3-flow-'+fw+'.png')});
  await page.getByRole('button',{name:'Đổi sáng / tối'}).click();if(await page.locator('html').getAttribute('data-theme')!=='light')throw Error('Full flow theme failed');
  await page.evaluate(()=>{window.print=()=>{window.printCalled=true;};});await page.locator('.cf-tool').click();if(!(await page.evaluate(()=>window.printCalled)))throw Error('Print hook failed');
  await page.setViewportSize({width:390,height:844});
 }
 if(errors.length)throw Error(errors.join('\n'));console.log('PASS: two frameworks, 8 year views contain exact required/elective/note content, credit totals, keyboard, aligned edges, equal columns, responsive, original 8-term charts, theme and print hooks.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
