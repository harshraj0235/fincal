import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jewelleryPrice, rateForPurity } from '../../src/lib/finance/goldPrice.ts';

test('jewellery price: 10 g at ₹7,000/g, 12% making, 3% GST', () => {
  const r = jewelleryPrice({ ratePerGram: 7000, grams: 10, makingPct: 12 });
  assert.equal(r.metal, 70000);
  assert.equal(r.making, 8400);
  assert.ok(Math.abs(r.gst - 2352) < 1e-9);
  assert.ok(Math.abs(r.total - 80752) < 1e-9);
});

test('jewellery price: flat making per gram overrides percent', () => {
  const r = jewelleryPrice({ ratePerGram: 100, grams: 2, makingPct: 50, makingPerGram: 10 });
  assert.equal(r.making, 20);
  assert.ok(Math.abs(r.total - 226.6) < 1e-9);
});

test('purity conversion: 22K is 916/999 of 24K', () => {
  assert.ok(Math.abs(rateForPurity(9990, '22K') - 9160) < 1e-9);
  assert.equal(rateForPurity(9990, '24K'), 9990);
});
