export const BNB_CHAIN_ID = 56;
export const SIMULATION_LABEL = "SIMULATED_SETTLEMENT_NOT_ONCHAIN";
/** BSC USDT (BEP-20) — verify before funding; config is explicit, never guessed at runtime. */
export const BSC_USDT = "0x55d398326f99059ff775485246999027b3197955";
export const DEFAULT_CAPS = {
  maxPerPaymentWei: 100_000_000_000_000_000n, // 0.1 BNB-equivalent units
  maxPerDayWei: 500_000_000_000_000_000n,     // 0.5 / day
};
