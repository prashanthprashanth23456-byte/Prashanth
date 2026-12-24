import test from 'node:test'
import assert from 'node:assert/strict'
import {check,batch,csv} from './dist/checker.mjs'
test('Listed company and leading zeroes',()=>{
 const r=check(' L17110mh1973plc019786 ')
 assert.deepEqual([r.listing,r.state,r.year,r.type,r.registration],['Listed','Maharashtra','1973','Public limited','019786'])
})
test('LLPIN has no embedded year or state',()=>{
 const r=check('aaa-1234')
 assert.deepEqual([r.entity,r.state,r.year,r.errors],['LLP','Not encoded','Not encoded',[]])
})
test('LLPIN suffix must be exactly four digits',()=>{
 for(const id of ['AAA-12345','AAA-123','AAA-1A23','AAA--1234'])
   assert.match(check(id).errors.join(' '),/four digits/,id)
})
test('missing hyphen and malformed prefix',()=>{
 assert.match(check('AAA1234').errors.join(' '),/hyphen/)
 assert.match(check('A2A-1234').errors.join(' '),/three letters/)
})
test('all six bad CIN fields are diagnosed',()=>{
 assert.equal(check('X12A45ZZ2999XXX00000X').errors.length,6)
})
test('year boundary and unlisted company',()=>{
 const id='U12345KA2026OPC123456'
 assert.equal(check(id,1,2025).errors.length,1)
 assert.equal(check(id,1,2026).listing,'Unlisted')
})
test('blank lines, duplicates and long lists',()=>{
 assert.deepEqual(batch(' \nAAA-1234\r\n\nAAA-1234').map(r=>r.line),[2,4])
 assert.equal(batch('AAA-1234\n'.repeat(50000)).length,50000)
 assert.ok(check('L'.repeat(100000)).errors.length)
})
test('escape quotes and formula prefixes in exports',()=>{
 assert.ok(csv(batch('=1+"2"')).includes("'=1+\"\"2\"\""))
})
