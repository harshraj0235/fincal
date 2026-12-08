// Old vs new regime data table.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { regimeTable, regimeRow } from '../../src/lib/tax/regimeTable.ts';
import { computeIncomeTax } from '../../src/lib/tax/incomeTax.ts';

test('regime table: zero new-regime tax up to ₹12.75 lakh salary, values match the engine', () => {
  assert.equal(regimeRow(12.75).newTax, 0);
  assert.ok(regimeRow(13).newTax > 0);
  for (const r of regimeTable()) {
    assert.equal(r.newTax, computeIncomeTax({ regime: 'new', salary: r.salary }).totalTax);
    assert.equal(r.oldTax[0], computeIncomeTax({ regime: 'old', salary: r.salary }).totalTax);
    if (r.breakEven !== null) {
      assert.ok(computeIncomeTax({ regime: 'old', salary: r.salary, deductions: r.breakEven }).totalTax <= r.newTax);
    }
  }
});

test('regime table: old-regime tax never rises as deductions rise', () => {
  for (const r of regimeTable()) for (let i = 1; i < r.oldTax.length; i++) assert.ok(r.oldTax[i] <= r.oldTax[i - 1]);
});
