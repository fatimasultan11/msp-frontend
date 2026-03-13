import { PRIVACY_REQUESTS } from "@/data/mock/enterpriseOps";
import { AUDIT_EVENTS } from "@/data/mock/platformOps";
import type { PrivacyRequest } from "@/types/enterpriseOps";

export interface ImmutableAuditEntry {
  id: string;
  timestamp: string;
  actorRole: "ops" | "compliance" | "system";
  action: string;
  resource: string;
  outcome: "success" | "warning" | "failed";
  hash: string;
  previousHash: string;
}

let privacyRequestStore: PrivacyRequest[] = [...PRIVACY_REQUESTS];

function pseudoHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `0x${Math.abs(hash).toString(16).padStart(8, "0")}`;
}

function buildImmutableLog(): ImmutableAuditEntry[] {
  let previous = "GENESIS";
  return AUDIT_EVENTS.map((event) => {
    const hash = pseudoHash(`${previous}|${event.id}|${event.timestamp}|${event.action}|${event.outcome}`);
    const row: ImmutableAuditEntry = {
      id: event.id,
      timestamp: event.timestamp,
      actorRole: event.actorRole,
      action: event.action,
      resource: event.resource,
      outcome: event.outcome,
      hash,
      previousHash: previous,
    };
    previous = hash;
    return row;
  });
}

let immutableLogStore: ImmutableAuditEntry[] = buildImmutableLog();

export async function getPrivacyRequests(): Promise<PrivacyRequest[]> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  return privacyRequestStore;
}

export async function updatePrivacyRequestStatus(
  id: string,
  status: PrivacyRequest["status"]
): Promise<PrivacyRequest | null> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  privacyRequestStore = privacyRequestStore.map((request) =>
    request.id === id ? { ...request, status } : request
  );
  return privacyRequestStore.find((request) => request.id === id) ?? null;
}

export async function getImmutableAuditEntries(): Promise<ImmutableAuditEntry[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return immutableLogStore;
}

export async function verifyImmutableAuditChain(): Promise<{ valid: boolean; checked: number }> {
  await new Promise((resolve) => setTimeout(resolve, 420));
  const valid = immutableLogStore.every((row, index) =>
    index === 0 ? row.previousHash === "GENESIS" : row.previousHash === immutableLogStore[index - 1]?.hash
  );
  return { valid, checked: immutableLogStore.length };
}
