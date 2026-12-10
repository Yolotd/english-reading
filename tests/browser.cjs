// Run locally with Playwright installed. TEST_URL may point to the published site.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
const browser=await chromium.launch({headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:1050},acceptDownloads:true});
const page=await ctx.newPage(), errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.goto(process.env.TEST_URL||'http://localhost:5173/');
await page.getByRole('heading',{name:'把英语用在你的日常里。'}).waitFor();
fs.mkdirSync('test-results',{recursive:true});
await page.screenshot({path:'test-results/desktop.png',fullPage:true});
await page.getByRole('button',{name:'开始今日课程',exact:true}).click();
let guard=0;
while(await page.getByRole('button',{name:'看看意思',exact:true}).count()){
 assert.ok(guard++<10);await page.getByRole('button',{name:'看看意思',exact:true}).click();
 const next=page.getByRole('button',{name:'收进词库，继续',exact:true});
 if(await next.count())await next.click();else await page.getByRole('button',{name:'开始读句子',exact:true}).click();
}
const grammar=await page.evaluate(async()=>{const {lessons}=await import('./data/adult/index.js');return lessons[0].grammar;});
await page.locator('[data-action="grammar-answer"]').nth(grammar.check.answer).click();await page.locator('[data-action="grammar-confirm"]').click();
guard=0;
while(await page.getByRole('button',{name:'分开看看这句话',exact:true}).count()){
 assert.ok(guard++<10);await page.getByRole('button',{name:'分开看看这句话',exact:true}).click();
 const next=page.getByRole('button',{name:'我理解了，下一句',exact:true});
 if(await next.count())await next.click();else await page.getByRole('button',{name:'进入阅读应用',exact:true}).click();
}
await page.getByRole('button',{name:'中文帮助',exact:true}).click();assert.ok(await page.locator('.translation').count()>0);
await page.getByRole('button',{name:'原文',exact:true}).click();
await page.getByRole('button',{name:'逐句',exact:true}).click();assert.ok(await page.locator('.reading-line').count()>1);
await page.getByRole('button',{name:'读完了，检查理解',exact:true}).click();
const lesson=await page.evaluate(async()=>{const {lessons}=await import('./data/adult/index.js');return lessons[0];});
await page.locator('.quiz-options button').nth((lesson.questions[0].answer+1)%3).click();
assert.ok(await page.getByText('再想一想。',{exact:true}).count());
await page.getByRole('button',{name:'重新选择',exact:true}).click();
await page.locator('.quiz-options button').nth(lesson.questions[0].answer).click();
await page.getByRole('button',{name:'下一题',exact:true}).click();
await page.reload();await page.getByRole('button',{name:'开始今日课程',exact:true}).click();
guard=0;
while(await page.getByRole('button',{name:'显示意思',exact:true}).count()){
 assert.ok(guard++<15);await page.getByRole('button',{name:'显示意思',exact:true}).click();await page.getByRole('button',{name:'记得',exact:true}).click();
}
await page.getByText(lesson.questions[1].prompt,{exact:true}).waitFor();
for(let i=1;i<lesson.questions.length;i++){
 await page.locator('.quiz-options button').nth(lesson.questions[i].answer).click();
 await page.getByRole('button',{name:i===lesson.questions.length-1?'完成理解检查':'下一题',exact:true}).click();
}
await page.getByRole('heading',{name:'本课理解检查已完成。'}).waitFor();
await page.getByRole('button',{name:'今天先到这里',exact:true}).click();
assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('readstep-adult-v2')).completed),[1]);
await page.getByRole('button',{name:'阅读练习',exact:true}).click();
assert.equal(await page.locator('.article-card').count(),8);
await page.getByRole('button',{name:'粘贴自己的英文',exact:true}).click();
await page.getByLabel('文章标题',{exact:true}).fill('安全测试');
await page.getByLabel('英文内容',{exact:true}).fill('I have a book. This is a test. <img src=x onerror="window.__xss=1">');
await page.getByRole('button',{name:'开始读这篇文章',exact:true}).click();
assert.equal(await page.evaluate(()=>window.__xss),undefined);assert.equal(await page.locator('.reading-text img').count(),0);
await page.locator('[data-word="have"]').first().click();await page.getByRole('dialog').waitFor();await page.getByRole('button',{name:'收进词库',exact:true}).click();
await page.getByRole('button',{name:'保存到我的书架',exact:true}).click();
await page.getByRole('button',{name:'学习设置',exact:true}).click();
const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'导出进度备份',exact:true}).click();const download=await downloadPromise;await download.saveAs('test-results/backup.json');
const data=JSON.parse(fs.readFileSync('test-results/backup.json','utf8'));assert.deepEqual(data.state.completed,[1]);assert.equal(data.state.saved.length,1);
page.once('dialog',d=>d.accept());await page.locator('#import-file').setInputFiles('test-results/backup.json');await page.getByText('学习进度已导入。',{exact:true}).waitFor();
const prev=await page.evaluate(()=>localStorage.getItem('readstep-adult-v2'));
await page.locator('#import-file').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"app":"readstep","state":{}}')});
assert.equal(await page.evaluate(()=>localStorage.getItem('readstep-adult-v2')),prev);
await page.getByRole('button',{name:'今日学习',exact:true}).click();
for(const width of [1440,1024,768,390,320]){
 await page.setViewportSize({width,height:900});await page.waitForTimeout(80);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${width}`);
 if(width===390)await page.screenshot({path:'test-results/mobile.png',fullPage:true});
}
assert.deepEqual(errors,[]);
// Corrupted original must survive new learning, and be exportable.
const broken=await ctx.newPage();await broken.goto(process.env.TEST_URL||'http://localhost:5173/');await broken.evaluate(()=>localStorage.setItem('readstep-adult-v2','BROKEN-ORIGINAL'));await broken.reload();
await broken.getByRole('button',{name:'开始今日课程',exact:true}).click();await broken.getByRole('button',{name:'看看意思',exact:true}).click();
assert.equal(await broken.evaluate(()=>localStorage.getItem('readstep-adult-v2')),'BROKEN-ORIGINAL');
console.log('PASS adult desktop/mobile, full lesson, wrong answer, quiz resume, review, reader, XSS, backup roundtrip, invalid backup, corrupted storage protection');
await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
