export type AccessState =
  | "pending_kyc"
  | "pending_2fa"
  | "active"
  | "suspended"
  | "locked";

export interface AccessUserRecord {
  id: string;
  fullName: string;
  email: string;
  role: "pilgrim" | "host" | "agent" | "supplier" | "ops" | "compliance";
  registeredAt: string;
  accessState: AccessState;
  riskScore: number;
}

let accessUsersStore: AccessUserRecord[] = [
  {
    id: "u-1001",
    fullName: "Ahmed Ali",
    email: "ahmed@example.com",
    role: "pilgrim",
    registeredAt: "2026-03-08 10:32",
    accessState: "pending_2fa",
    riskScore: 24,
  },
  {
    id: "u-1002",
    fullName: "Fatima Khan",
    email: "fatima@example.com",
    role: "agent",
    registeredAt: "2026-03-06 18:02",
    accessState: "pending_kyc",
    riskScore: 37,
  },
  {
    id: "u-1003",
    fullName: "Omar Sharif",
    email: "omar@example.com",
    role: "host",
    registeredAt: "2026-03-01 09:17",
    accessState: "active",
    riskScore: 12,
  },
  {
    id: "u-1004",
    fullName: "Zainab Noor",
    email: "zainab@example.com",
    role: "supplier",
    registeredAt: "2026-02-28 12:45",
    accessState: "locked",
    riskScore: 72,
  },
];

export async function getAccessUsers(): Promise<AccessUserRecord[]> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  return accessUsersStore;
}

export async function updateAccessState(
  userId: string,
  next: AccessState
): Promise<AccessUserRecord | null> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  accessUsersStore = accessUsersStore.map((user) =>
    user.id === userId ? { ...user, accessState: next } : user
  );
  return accessUsersStore.find((user) => user.id === userId) ?? null;
}
