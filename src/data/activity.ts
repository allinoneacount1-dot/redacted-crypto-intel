export interface ActivityEvent {
  id: string;
  text: string;
  timeAgo: string;
}

export const activityEvents: ActivityEvent[] = [
  { id: "a1", text: "AGENT #4821 UPGRADED TO LEVEL 2", timeAgo: "14 MIN AGO" },
  { id: "a2", text: "AGENT #1107 READ DOSSIER 2026-0612-A", timeAgo: "2 MIN AGO" },
  { id: "a3", text: "WAITLIST POSITION #312 CLAIMED", timeAgo: "6 MIN AGO" },
  { id: "a4", text: "AGENT #2940 SET TRIPWIRE ON ████", timeAgo: "9 MIN AGO" },
  { id: "a5", text: "AGENT #0387 RENEWED CLEARANCE · LEVEL 3", timeAgo: "21 MIN AGO" },
  { id: "a6", text: "DOSSIER 2026-0611-A MARKED VERIFIED +212%", timeAgo: "1 HR AGO" },
  { id: "a7", text: "AGENT #5521 REQUESTED DOSSIER ON ████", timeAgo: "3 MIN AGO" },
  { id: "a8", text: "AGENT #1209 DOWNGRADED TO LEVEL 1", timeAgo: "45 MIN AGO" },
  { id: "a9", text: "DOSSIER 2026-0610-B MARKED BURNED -9.2%", timeAgo: "2 HR AGO" },
  { id: "a10", text: "WAITLIST POSITION #313 CLAIMED", timeAgo: "1 MIN AGO" },
];

export function getActivityEvents(): ActivityEvent[] {
  return activityEvents;
}
