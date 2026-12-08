// CAGR, salary hike and KVP calculators.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cagr, grow, absoluteReturn, yearsTo, salaryHike, hikePct } from '../../src/lib/finance/cagr.ts';
import { kvp } from '../../src/lib/finance/kvp.ts';
import { KVP_MONTHS, rateOf } from '../../src/data/rates/smallSavings.ts';

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('CAGR: doubling in 10 years is 7.177%; round-trips with grow and yearsTo', () => {
  near(cagr(100, 200, 10), 7.17734625, 1e-6);
  near(cagr(100000, 161051, 5), 10, 1e-9);
  near(grow(100, cagr(100, 345, 7), 7), 345, 1e-9);
  near(yearsTo(100, 200, 7.17734625), 10, 1e-6);
  near(absoluteReturn(100, 250), 150);
  assert.ok(Number.isNaN(cagr(0, 100, 5)));
});

test('salary hike: 10% on ₹12 lakh, 6% inflation', () => {
  const h = salaryHike(1200000, 10, 6);
  near(h.next, 1320000, 1e-6);
  near(h.monthlyIncrease, 10000, 1e-6);
  near(h.realPct, (1.1 / 1.06 - 1) * 100);
  near(hikePct(1200000, 1320000), 10);
});

test('KVP: doubles in the notified period, and that period matches the notified rate', () => {
  const r = kvp(50000, new Date('2026-04-15T00:00:00Z'));
  assert.equal(r.maturityValue, 100000);
  assert.equal(r.months, KVP_MONTHS);
  assert.equal(r.maturityDate.toISOString().slice(0, 10), '2035-11-15');
  // 115 months at 7.5% compounded yearly doubles the money (to within 0.01 percentage point).
  near(r.effectivePct, rateOf('kvp'), 0.01);
});
