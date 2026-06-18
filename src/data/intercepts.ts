export interface InterceptLine {
  id: string;
  timestamp: string;
  rawText: string;
  redactedIndices: [number, number][];
}

export const interceptLines: InterceptLine[] = [
  {
    id: "i1",
    timestamp: "23:41:07",
    rawText: "WHALE TRANSFER \u00b7 ASSET: BTC \u00b7 SIZE: 14,200 \u00b7 DEST: COLD",
    redactedIndices: [[21, 24], [32, 38]],
  },
  {
    id: "i2",
    timestamp: "23:42:51",
    rawText: "FUNDING ANOMALY \u00b7 SOL \u00b7 DIRECTION: SHORT \u00b7 CONF: 88%",
    redactedIndices: [[18, 21], [34, 39]],
  },
  {
    id: "i3",
    timestamp: "23:44:13",
    rawText: "SOCIAL SPIKE +212% \u00b7 PYRE \u00b7 SMART MONEY: EXITING",
    redactedIndices: [[21, 25]],
  },
  {
    id: "i4",
    timestamp: "23:45:02",
    rawText: "LIQUIDATION CLUSTER MAPPED \u00b7 ETH AT $3,217 \u00b7 DEPTH: HIGH",
    redactedIndices: [[28, 31], [35, 40]],
  },
  {
    id: "i5",
    timestamp: "23:46:38",
    rawText: "DORMANT WALLET REACTIVATED \u00b7 AGE: 4 YEARS \u00b7 ACTION: STAKE",
    redactedIndices: [[29, 30], [40, 45]],
  },
  {
    id: "i6",
    timestamp: "23:47:55",
    rawText: "OTC BLOCK DETECTED \u00b7 8,500 ETH \u00b7 COUNTERPARTY: VENTURE",
    redactedIndices: [[22, 26], [43, 50]],
  },
  {
    id: "i7",
    timestamp: "23:49:21",
    rawText: "CONTRACT DEPLOYED \u00b7 TEAM: NMBR \u00b7 INTERFACE: STAKING",
    redactedIndices: [[21, 25], [37, 44]],
  },
  {
    id: "i8",
    timestamp: "23:50:44",
    rawText: "EXCHANGE RESERVES -3.1% IN 24H \u00b7 ASSET: BTC",
    redactedIndices: [[37, 40]],
  },
];

export function getInterceptLines(): InterceptLine[] {
  return interceptLines;
}
