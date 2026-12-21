const {chromium}=require(process.argv[2]||'playwright');
const path=require('node:path');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/docs/sv08-mock/v2.html',{waitUntil:'networkidle'});
 await page.screenshot({path:path.join(__dirname,'v2-desktop.png'),fullPage:true});
 await page.screenshot({path:path.join(__dirname,'v2-first-screen.png')});
 await page.getByRole('tab').first().focus();await page.keyboard.press('ArrowDown');
 if(await page.getByRole('tab').nth(1).getAttribute('aria-selected')!=='true')throw Error('Keyboard tab selection failed');
 if(!(await page.locator('#track-title').textContent()).includes('dữ liệu'))throw Error('Panel not updated');
 for(let i=0;i<3;i++){await page.getByRole('button',{name:'Ảnh tiếp theo'}).click();await page.waitForFunction(()=>document.querySelector('#lab-photo').complete&&document.querySelector('#lab-photo').naturalWidth>0);}
 if(await page.locator('.image-index').textContent()!=='01 — 03')throw Error('Photo cycle failed');
 for(const width of [320,390,768,1280,1440]){await page.setViewportSize({width,height:900});if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow '+width);}
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Menu ☰'}).click();if(!(await page.locator('#nav').isVisible()))throw Error('Menu failed');await page.keyboard.press('Escape');if(await page.locator('#nav').isVisible())throw Error('Escape failed');
 await page.getByRole('tab').first().click();await page.screenshot({path:path.join(__dirname,'v2-mobile.png'),fullPage:true});
 await page.reload();await page.keyboard.press('Tab');if(await page.evaluate(()=>document.activeElement.className)!=='skip')throw Error('Skip link failed');
 if(!(await page.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0))))throw Error('Image failed');
 if(errors.length)throw Error(errors.join('\n'));console.log('PASS: screenshots, images, keyboard tabs + content, photo navigation, mobile menu/Escape, 320–1440 reflow, skip link, no page errors.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
