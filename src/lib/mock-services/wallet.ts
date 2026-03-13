import { WALLET_DOCUMENTS } from "@/data/mock/pilgrimPortal";
import type { WalletDocument, WalletShareRecord } from "@/types/wallet";

let walletStore: WalletDocument[] = [...WALLET_DOCUMENTS];
let shareStore: WalletShareRecord[] = [];

export async function getWalletDocuments(): Promise<WalletDocument[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return walletStore;
}

export async function downloadWalletDocument(documentId: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  const found = walletStore.find((item) => item.id === documentId);
  if (!found) throw new Error("Document not found");
  return `Downloaded ${found.title}.pdf`;
}

export async function downloadAllWalletDocuments(): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  return `Downloaded ${walletStore.length} documents as wallet-bundle.zip`;
}

export async function getWalletShares(): Promise<WalletShareRecord[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return shareStore;
}

export async function createWalletShare(input: {
  documentId: string;
  channel: WalletShareRecord["channel"];
  passcodeProtected: boolean;
  expiresInHours: number;
}): Promise<WalletShareRecord> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  const found = walletStore.find((item) => item.id === input.documentId);
  if (!found) throw new Error("Unable to share: document not found.");
  const expiresAt = new Date(Date.now() + input.expiresInHours * 60 * 60 * 1000).toISOString();
  const created: WalletShareRecord = {
    id: `ws-${Date.now()}`,
    documentId: input.documentId,
    channel: input.channel,
    expiresAt,
    passcodeProtected: input.passcodeProtected,
    status: "active",
  };
  shareStore = [created, ...shareStore];
  return created;
}

export async function revokeWalletShare(shareId: string): Promise<WalletShareRecord | null> {
  await new Promise((resolve) => setTimeout(resolve, 320));
  shareStore = shareStore.map((share) =>
    share.id === shareId ? { ...share, status: "revoked" } : share
  );
  return shareStore.find((share) => share.id === shareId) ?? null;
}
