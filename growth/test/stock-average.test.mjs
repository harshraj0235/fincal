import test from 'node:test';
import assert from 'node:assert/strict';
import { averagePrice, sharesForTarget } from '../../src/lib/finance/stockAverage.ts';

test('weighted average price', () => {
  const r = averagePrice([{ quantity: 10, price: 100 }, { quantity: 30, price: 80 }]);
  assert.equal(r.quantity, 40);
  assert.equal(r.invested, 3400);
  assert.equal(r.average, 85);
});

test('shares needed to reach a target average', () => {
  // 100 @ ₹200; buying at ₹150 to average ₹180 needs 100*(200-180)/(180-150) = 66.67 -> 67 shares
  assert.equal(sharesForTarget([{ quantity: 100, price: 200 }], 150, 180), 67);
  // Target below the new buy price cannot be reached
  assert.equal(sharesForTarget([{ quantity: 100, price: 200 }], 150, 140), null);
});
