import test from 'node:test'
import assert from 'node:assert/strict'
import {buildPrompt,catalog,recipes} from '../src/catalog.js'
test('All 2048 selections include the expected specifications and no duplicates',()=>{
 assert.equal(catalog.length,11)
 for(let bits=0;bits<2048;bits++){
 const ids=catalog.filter((_,i)=>bits&1<<i).map(c=>c.id)
 const prompt=buildPrompt([...ids,...ids].reverse(),'我的页面','简洁')
 assert.deepEqual(Array.from(prompt.matchAll(/^(\d{2}) · /gm),m=>m[1]),ids)
 if(bits)assert.ok(prompt.includes('我的页面')&&prompt.includes('简洁'))
 else assert.equal(prompt,'')
 for(const c of catalog)assert.equal(prompt.includes(c.spec),ids.includes(c.id))
 }
})
test('presets resolve',()=>recipes.forEach(r=>assert.ok(r.ids.every(id=>catalog.some(c=>c.id===id)))))
