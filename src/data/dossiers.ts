export type Outcome = "VERIFIED" | "BURNED" | "PENDING";

export interface Dossier {
  id: string;
  codeName: string;
  issuedAt: string;
  asset: string;
  issuePrice: number;
  currentPrice: number;
  changePct: number;
  confidence: number;
  outcome: Outcome;
  summary: string;
  redactedSummary: string;
  readersCount: number;
  sparklineData?: { time: string; price: number }[];
}

export const dossiers: Dossier[] = [
  {
    id: "2026-0609-A",
    codeName: "QUIET HARVEST",
    issuedAt: "2026-06-09T23:41:07Z",
    asset: "BTC",
    issuePrice: 91400,
    currentPrice: 97214,
    changePct: 6.4,
    confidence: 91,
    outcome: "VERIFIED",
    summary: `Three dormant wallets, silent since 2021, absorbed 14,200 BTC across 48 hours using sub-threshold orders designed to evade exchange surveillance. Identical execution fingerprint last observed 11 days before the March rally. Funding rates remain neutral — the crowd has not noticed. Assessment: accumulation phase, late stage. Expected repricing window: 9–14 days.`,
    redactedSummary: `Three dormant wallets, silent since ████, absorbed ██,███ BTC across 48 hours using ████████████ orders designed to evade exchange surveillance. Identical execution fingerprint last observed ██ days before the ████ rally. Assessment: ████████ phase, ████ stage. Expected repricing window: █–██ days.`,
    readersCount: 2417,
    sparklineData: generateSparkline(91400, 97214, 20),
  },
  {
    id: "2026-0609-B",
    codeName: "LOUD ROOM, EMPTY CHAIRS",
    issuedAt: "2026-06-09T21:15:00Z",
    asset: "$PYRE",
    issuePrice: 0.42,
    currentPrice: 0.13,
    changePct: -69.0,
    confidence: 93,
    outcome: "VERIFIED",
    summary: `Social mentions up 340% in 72 hours. Meanwhile, the 9 wallets holding 31% of supply moved 80% of their position to exchange deposits, staggered to avoid alarms. The noise is a exit door held open by influencers paid in the same token. Assessment: distribution masked as community growth. Direction: down, hard.`,
    redactedSummary: `Social mentions up ███% in 72 hours. Meanwhile, the █ wallets holding ██% of supply moved ██% of their position to exchange deposits, ███████████ to avoid alarms. The noise is a ████ door held open by ████████████ paid in the same token. Assessment: ████████████ masked as community growth. Direction: ████, hard.`,
    readersCount: 2201,
    sparklineData: generateSparkline(0.42, 0.13, 20),
  },
  {
    id: "2026-0610-A",
    codeName: "THE TIDE GAUGE",
    issuedAt: "2026-06-10T18:22:00Z",
    asset: "ETH",
    issuePrice: 3540,
    currentPrice: 3891,
    changePct: 9.9,
    confidence: 84,
    outcome: "VERIFIED",
    summary: `Stablecoin inflows to spot exchanges hit a 60-day high while ETH exchange reserves fell to a 2-year low. Dry powder is loading against shrinking supply. Options desks are pricing calm; on-chain disagrees. When dealers are wrong, the unwind is fuel. Assessment: upside dislocation within 5 sessions.`,
    redactedSummary: `Stablecoin inflows to spot exchanges hit a ██-day high while ETH exchange reserves fell to a █-year low. Dry powder is ███████ against ████████ supply. Options desks are █████████ calm; on-chain ██████████. When dealers are wrong, the ██████ is fuel. Assessment: ██████ dislocation within █ sessions.`,
    readersCount: 2389,
    sparklineData: generateSparkline(3540, 3891, 20),
  },
  {
    id: "2026-0610-B",
    codeName: "PHANTOM LIQUIDITY",
    issuedAt: "2026-06-10T14:08:00Z",
    asset: "$KORV",
    issuePrice: 1.84,
    currentPrice: 1.67,
    changePct: -9.2,
    confidence: 78,
    outcome: "BURNED",
    summary: `Order book depth on $KORV tripled overnight across three venues, suggesting institutional onboarding. Assessment was upside continuation. POST-MORTEM: the depth was spoofed — mirrored orders cancelled within 400ms of any taker approach. The agency was deceived by a liquidity mirage. Dossier marked BURNED. Detection model updated. We print our misses.`,
    redactedSummary: `Order book depth on ████ tripled overnight across ████ venues, suggesting ██████████████ onboarding. Assessment was ██████ continuation. POST-MORTEM: the depth was ██████ — mirrored orders ██████████ within ███ms of any taker approach. The agency was ███████ by a ██████████ mirage. Dossier marked ██████. Detection model updated.`,
    readersCount: 2355,
    sparklineData: generateSparkline(1.84, 1.67, 20),
  },
  {
    id: "2026-0611-A",
    codeName: "INSIDER CLOCK",
    issuedAt: "2026-06-11T09:33:00Z",
    asset: "$NMBR",
    issuePrice: 0.087,
    currentPrice: 0.27,
    changePct: 212.0,
    confidence: 88,
    outcome: "VERIFIED",
    summary: `Token unlock scheduled in 6 days, yet insider wallets are buying, not hedging — 14 wallets linked to the founding team added 2.1% of supply via OTC. Insiders buying their own unlock is the rarest signal in this market. They know what ships. Assessment: announcement-grade catalyst before unlock date.`,
    redactedSummary: `Token unlock scheduled in █ days, yet insider wallets are ██████, not hedging — ██ wallets linked to the ████████████ added █.█% of supply via ███. Insiders ██████ their own unlock is the rarest signal in this market. They know what █████. Assessment: ██████████████ catalyst before unlock date.`,
    readersCount: 2440,
    sparklineData: generateSparkline(0.087, 0.27, 20),
  },
  {
    id: "2026-0611-B",
    codeName: "THE CASCADE MAP",
    issuedAt: "2026-06-11T16:45:00Z",
    asset: "SOL",
    issuePrice: 231,
    currentPrice: 213,
    changePct: -7.8,
    confidence: 81,
    outcome: "VERIFIED",
    summary: `Leverage on SOL perps reached the 97th percentile with long liquidation clusters stacked at $224 and $217. A push through the first cluster triggers the second — a mapped cascade. Whales positioned short 4 hours ago. Assessment: engineered flush imminent. Expect violence, then reclaim.`,
    redactedSummary: `Leverage on ███ perps reached the ███ percentile with long liquidation clusters stacked at ███ and ███. A push through the █████ cluster triggers the ███████ — a mapped cascade. Whales positioned ████ █ hours ago. Assessment: engineered █████ imminent. Expect ████████, then reclaim.`,
    readersCount: 2398,
    sparklineData: generateSparkline(231, 213, 20),
  },
  {
    id: "2026-0612-A",
    codeName: "COLD STORAGE EXODUS",
    issuedAt: "2026-06-12T23:41:07Z",
    asset: "████",
    issuePrice: 0,
    currentPrice: 0,
    changePct: 0,
    confidence: 91,
    outcome: "PENDING",
    summary: `████████ exchange's cold storage moved ██,███ ████ to ████████████ addresses over 6 hours. Pattern matches ████████ preparation, not security rotation. If correct, ████████ will ████████ within ██ hours. Cleared agents have been advised to ████████████.`,
    redactedSummary: `████████ exchange's cold storage moved ██,███ ████ to ████████████ addresses over 6 hours. Pattern matches ████████ preparation, not security rotation. If correct, ████████ will ████████ within ██ hours. Cleared agents have been advised to ████████████.`,
    readersCount: 2403,
  },
  {
    id: "2026-0612-B",
    codeName: "THE COPYCAT",
    issuedAt: "2026-06-12T20:18:00Z",
    asset: "████",
    issuePrice: 0,
    currentPrice: 0,
    changePct: 0,
    confidence: 86,
    outcome: "PENDING",
    summary: `A wallet cluster is mirroring trades of ████████████ — the fund that front-ran the last three listings on ████████. The mirror began accumulating ████ at ██:██ UTC today. Historical follow-through: ██%. Assessment: ████████.`,
    redactedSummary: `A wallet cluster is mirroring trades of ████████████ — the fund that front-ran the last three listings on ████████. The mirror began accumulating ████ at ██:██ UTC today. Historical follow-through: ██%. Assessment: ████████.`,
    readersCount: 2371,
  },
  {
    id: "2026-0612-C",
    codeName: "GAS SIGNATURE",
    issuedAt: "2026-06-12T15:55:00Z",
    asset: "████",
    issuePrice: 0,
    currentPrice: 0,
    changePct: 0,
    confidence: 79,
    outcome: "PENDING",
    summary: `Deployment of an unannounced contract by ████████ core team, verified via gas signature analysis. The contract interface matches ████████████. Public announcement estimated within ██ hours. The market has not priced ████████.`,
    redactedSummary: `Deployment of an unannounced contract by ████████ core team, verified via gas signature analysis. The contract interface matches ████████████. Public announcement estimated within ██ hours. The market has not priced ████████.`,
    readersCount: 2340,
  },
  {
    id: "2026-0608-A",
    codeName: "DEAD MAN'S WALLET",
    issuedAt: "2026-06-08T11:27:00Z",
    asset: "$VELD",
    issuePrice: 3.2,
    currentPrice: 4.85,
    changePct: 51.6,
    confidence: 82,
    outcome: "VERIFIED",
    summary: `A wallet inactive for 4 years — tagged to an early $VELD architect presumed exited — reactivated and began staking rather than selling. Insiders returning to stake is conviction, not liquidity-seeking. Two associated wallets followed within 12 hours. Assessment: informed re-entry. Upside bias, 2-week horizon.`,
    redactedSummary: `A wallet inactive for █ years — tagged to an early ████ architect presumed ██████ — reactivated and began ███████ rather than ███████. Insiders returning to █████ is ███████████, not liquidity-seeking. ███ associated wallets followed within ██ hours. Assessment: informed ████████. Upside bias, █-week horizon.`,
    readersCount: 2156,
    sparklineData: generateSparkline(3.2, 4.85, 20),
  },
];

function generateSparkline(start: number, end: number, points: number): { time: string; price: number }[] {
  const data: { time: string; price: number }[] = [];
  const volatility = Math.abs(end - start) * 0.3;
  for (let i = 0; i < points; i++) {
    const progress = i / (points - 1);
    const basePrice = start + (end - start) * progress;
    const noise = (Math.random() - 0.5) * volatility;
    data.push({
      time: `T${i}`,
      price: Number((basePrice + noise).toFixed(i < 2 ? 2 : end < 10 ? 4 : 2)),
    });
  }
  data[data.length - 1].price = end;
  return data;
}

export function getDeclassifiedDossiers(): Dossier[] {
  return dossiers.filter((d) => d.outcome !== "PENDING");
}

export function getPendingDossiers(): Dossier[] {
  return dossiers.filter((d) => d.outcome === "PENDING");
}

export function getVerifiedDossiers(): Dossier[] {
  return dossiers.filter((d) => d.outcome === "VERIFIED");
}

export function getBurnedDossiers(): Dossier[] {
  return dossiers.filter((d) => d.outcome === "BURNED");
}

export function getHeroDossier(): Dossier {
  return dossiers.find((d) => d.id === "2026-0612-A") || dossiers[0];
}

export function getDeclassifiedForHome(): Dossier[] {
  return [
    dossiers.find((d) => d.id === "2026-0611-A")!,
    dossiers.find((d) => d.id === "2026-0610-A")!,
    dossiers.find((d) => d.id === "2026-0610-B")!,
  ];
}

export const clearanceLevels = [
  {
    level: 1 as const,
    name: "CIVILIAN",
    price: "Free",
    priceNote: "",
    features: ["Declassified archive access", "Weekly briefing digest", "72 hours behind the cleared"],
    stamp: null as string | null,
    seatCount: undefined,
    seatTotal: undefined,
  },
  {
    level: 2 as const,
    name: "FIELD AGENT",
    price: "$39",
    priceNote: "/mo",
    features: [
      "All dossiers in real time",
      "Live intercept feed",
      "Watchlist tripwires",
      "Full archive access",
    ],
    stamp: "EYES ONLY" as string | null,
    seatCount: 37,
    seatTotal: 500,
  },
  {
    level: 3 as const,
    name: "HANDLER",
    price: "$179",
    priceNote: "/mo",
    features: [
      "API access",
      "Custom intel tasking",
      "Private channel dispatches",
      "Pre-release signals",
    ],
    stamp: "TOP SECRET" as string | null,
    seatCount: undefined,
    seatTotal: undefined,
  },
];
