import test from 'node:test'
import assert from 'node:assert/strict'
import { coffee, yieldCups, pricePerServing, breakfasts } from '../calculators/coffee.mjs'

test('office of twenty',()=>assert.deepEqual(coffee(20,2,22,8,0,1000,20),
  {servings:880,needed:7040,packs:8,perCup:0.16,spend:160}))
test('10% extra, 250 g packs',()=>assert.deepEqual(coffee(20,2,22,8,10,250,5),
  {servings:880,needed:7744,packs:31,perCup:0.16,spend:155}))
test('fractional dose, exact pack boundary',()=>assert.equal(coffee(1,2,10,12.5,0,250,5).packs,1))
test('decimal average, round order up',()=>assert.equal(coffee(1,1.5,21,8,0,250,5).packs,2))
test('complete cups',()=>assert.deepEqual([7,8,10,16].map(g=>yieldCups(1000,g)),[142,125,100,62]))
test('loss',()=>assert.deepEqual([7,8,10,16].map(g=>yieldCups(1000,g,5)),[135,118,95,59]))
test('empty bag',()=>assert.equal(yieldCups(0,8),0))
test('invalid inputs',()=>{
  for (const value of [0,-1,NaN,Infinity]) {
    assert.equal(coffee(20,2,22,value,0,1000,20),null)
    assert.equal(coffee(20,2,22,8,0,value,20),null)
    assert.equal(pricePerServing(4,value),null)
    assert.equal(yieldCups(1000,value),null)
  }
  assert.equal(coffee(1,1,1,1,-1,1000,0),null)
  assert.equal(yieldCups(1000,8,101),null)
  assert.equal(breakfasts(50,80,2,.75,1.5),null)
})
test('pack price',()=>assert.equal(pricePerServing(4,10),0.4))
test('hotel attendance',()=>assert.equal(breakfasts(50,0.8,2,0.75,1.5),90))
