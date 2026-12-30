# Native delayed-feed identity qualification

## Scope

Fixes false `CHART_NOT_READY` / `VERIFICATION_FAILED` results when a chart uses a delayed-feed label and its native main-series metadata advertises the canonical instrument. Applies to chart symbol changes, chart readiness, session verification, loaded OHLCV and native loaded-bar quotes. This is not a qualification of every MCP tool or a strategy backtest.

## Identity rule

The shared fixed page helper accepts an exact resolved symbol, or a delayed `_DL` / `_DLY` venue label only when the same native main-series metadata supplies both that exact `full_name` and the canonical `pro_name`. The contract suffix must match exactly. Requested symbols must equal one of those two observed identities. No caller-supplied aliases, broad suffix stripping, exchange substitution or missing-metadata fallback is admitted. Unknown aliases, stale series, other venues and different expiries remain rejected.

The helper is serialized as fixed reviewed code by the existing browser evaluator, not supplied by tool arguments. Read results preserve both original identifiers rather than relabelling delayed data as real-time.

## Automated verification

Node 24.19.0: source syntax/schema check and static source audit passed. Full local suite: 435 passed, zero failed/skipped. Added unit and real-CDP-serialization regressions for metadata-backed aliases, canonical symbol selection, readiness, quotes, multi-page exports, and negative stale/missing-metadata cases. Fixtures do not constitute live evidence.

## Live qualification

On 2026-12-30 the local stdio MCP server was exercised against the connected TradingView chart on a separate research-layout tab:

* Native NQH2027 M1 metadata supplied `CME_MINI_DL:NQH2027` / `CME_MINI:NQH2027`.
* `chart_set_symbol` and `chart_wait_ready` verified the canonical requested instrument without discarding the delayed-feed label.
* `data_get_ohlcv`, `quote_get` and `data_export_ohlcv` succeeded.
* The JSON export independently contained 300 unique, strictly ordered candles, with finite, internally consistent OHLC values, from 14:35 through 19:34 UTC. It represents only loaded history, not an unlimited historical feed; the last candle can change.
* A read-only native metadata check also verified the `NASDAQ_DLY:NDX` / `NASDAQ:NDX` pair.

Private chart identifiers, session material and raw exports are deliberately excluded. No strategy profitability, real-time entitlement, alert delivery or broker operation is asserted.
