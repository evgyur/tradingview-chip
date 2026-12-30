import test from 'node:test';
import assert from 'node:assert/strict';
import { symbolIdentity } from '../src/core/symbol-identity.mjs';
import { assertFixedFunction } from '../src/core/security.mjs';

test('fixed identity helper accepts exact native identity without guessing', () => {
  assert.equal(typeof assertFixedFunction(symbolIdentity), 'string');
  assert.equal(symbolIdentity('CME_MINI:NQH2027', {pro_name:'CME_MINI:NQH2027'}), true);
  assert.equal(symbolIdentity('NASDAQ:AAPL', {full_name:'NASDAQ:AAPL'}), true);
});

test('delayed feed alias requires both names from the same native metadata', () => {
  for (const [label, canonical] of [['CME_MINI_DL:NQH2027','CME_MINI:NQH2027'], ['NASDAQ_DLY:NDX','NASDAQ:NDX']]) {
    const info = {full_name:label, pro_name:canonical};
    assert.equal(symbolIdentity(label, info), true);
    assert.equal(symbolIdentity(label, info, canonical), true);
    assert.equal(symbolIdentity(label, {pro_name:canonical}), false);
    assert.equal(symbolIdentity(label, {...info, full_name:canonical}), false);
    assert.equal(symbolIdentity(label, info, canonical+'!'), false);
  }
});

test('stale series, different expiry/venue, unknown aliases and missing metadata fail closed', () => {
  for (const [label, info] of [
    ['CME_MINI_DL:NQH2027',{full_name:'CME_MINI_DL:NQH2027', pro_name:'CME_MINI:NQM2027'}],
    ['CME_MINI_DL:NQH2027',{full_name:'CME_MINI_DL:NQH2027', pro_name:'OTHER:NQH2027'}],
    ['OTHER:NQH2027',{full_name:'OTHER:NQH2027', pro_name:'CME_MINI:NQH2027'}],
    ['CME_MINI_UNKNOWN:NQH2027',{full_name:'CME_MINI_UNKNOWN:NQH2027', pro_name:'CME_MINI:NQH2027'}],
    ['BINANCE:BTCUSDT',{pro_name:'NASDAQ:AAPL'}],
    ['CME_MINI_DL:NQH2027',null], ['',{}]
  ]) assert.equal(symbolIdentity(label, info), false);
});
