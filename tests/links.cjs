'use strict'
// 仅检查本地文件的题号、章节、回程锚点和手机宽度，不导出正文。
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const repo=path.resolve(__dirname,'..')
const bank=path.join(repo,'题库')
const lectures=path.join(repo,'讲义')
const questions=new Map()
for(const file of fs.readdirSync(bank).filter(f=>/^data_[a-z]+\.js$/.test(f))){
  const raw=fs.readFileSync(path.join(bank,file),'utf8')
  const source=JSON.parse(raw.slice(raw.indexOf('=',raw.indexOf('\n'))+1).trim().replace(/;$/,''))
  for (const q of source.qs) {
    assert.equal(questions.has(q.id),false,q.id+' 重号')
    questions.set(q.id,q.lk?.split('|')[0])
  }
}
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'})
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
    const targets=new Set(), errors=[]
    let pages=0,links=0,references=0,returns=0
    page.on('pageerror',e=>errors.push(e.message))
    for(const file of fs.readdirSync(lectures).filter(f=>f.endsWith('.html')&&f!=='演示.html')){
      pages++
      const slug='讲义/'+file
      await page.goto(pathToFileURL(path.join(lectures,file)).href)
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForFunction(()=>[...document.querySelectorAll('.qlink')].every(a=>a.href.includes('back=')))
      await page.waitForFunction(()=>document.documentElement.scrollWidth<=innerWidth, null, {timeout:4000})
      const data=await page.evaluate(()=>({
        anchors:[...document.querySelectorAll('[id]')].map(a=>a.id),
        links:[...document.querySelectorAll('.qlinks a.qlink')].map(a=>{
          const p=new URL(a.href).searchParams
          return {back:p.get('back'),sec:a.closest('section[id],.card-mem[id]')?.id,ids:(p.get('ids')||'').split(',').filter(Boolean)}
        })
      }))
      for(const id of data.anchors)targets.add(slug+'#'+id)
      for(const a of data.links){
        links++
        assert.equal(a.back,'../'+slug+(a.sec?'#'+a.sec:''))
        for(const id of a.ids){
          references++
          assert.ok(questions.has(id),slug+' 缺题 '+id)
        }
      }
    }
    assert.ok(pages>0 && links>0 && references>0)
    for(const [id,target] of questions){
      if(!target)continue
      returns++
      assert.ok(targets.has(target),id+' 回程位置无效')
    }
    assert.deepEqual(errors,[])
    console.log('原讲义',pages,'页，题库',questions.size,'条，练习入口',links,'个，含重复题号引用',references,'次，已有知识点回链',returns,'条，全部可解析')
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
