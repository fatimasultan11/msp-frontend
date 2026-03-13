import { DOCUMENT_ACCESS_LOGS, MANAGED_DOCUMENTS } from "@/data/mock/workflows";
import type { DocumentAccessLog, ManagedDocument } from "@/types/workflows";

let documentStore: ManagedDocument[] = [...MANAGED_DOCUMENTS];
let accessLogStore: DocumentAccessLog[] = [...DOCUMENT_ACCESS_LOGS];

export async function getManagedDocuments(): Promise<ManagedDocument[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return documentStore;
}

export async function getDocumentAccessLogs(): Promise<DocumentAccessLog[]> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return accessLogStore;
}

export async function uploadDocument(fileName: string): Promise<ManagedDocument> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  const created: ManagedDocument = {
    id: `doc-${Date.now()}`,
    name: fileName,
    category: "voucher",
    uploadedAt: new Date().toISOString().slice(0, 10),
    status: "processing",
  };
  documentStore = [created, ...documentStore];
  return created;
}

export async function mockVerifyLatest(documentId: string): Promise<ManagedDocument | null> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  documentStore = documentStore.map((item) =>
    item.id === documentId ? { ...item, status: "verified" } : item
  );
  return documentStore.find((item) => item.id === documentId) ?? null;
}

export async function generateShareLink(documentId: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  accessLogStore = [
    {
      id: `dal-${Date.now()}`,
      documentId,
      actor: "Pilgrim",
      action: "shared",
      at: new Date().toISOString().slice(0, 16).replace("T", " "),
    },
    ...accessLogStore,
  ];
  return `https://share.madinahspaces.mock/document/${documentId}?token=${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export async function updateDocumentGovernanceState(
  documentId: string,
  governanceState: "active" | "legal_hold" | "scheduled_deletion"
): Promise<ManagedDocument | null> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  documentStore = documentStore.map((doc) => (doc.id === documentId ? { ...doc, governanceState } : doc));
  accessLogStore = [
    {
      id: `dal-${Date.now()}`,
      documentId,
      actor: "Compliance Officer",
      action: "governance_updated",
      at: new Date().toISOString().slice(0, 16).replace("T", " "),
    },
    ...accessLogStore,
  ];
  return documentStore.find((doc) => doc.id === documentId) ?? null;
}

export async function orchestrateDocumentDeletion(
  documentId: string,
  step: "request" | "approve" | "execute" | "cancel"
): Promise<ManagedDocument | null> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  documentStore = documentStore.map((doc) => {
    if (doc.id !== documentId) return doc;
    if (step === "cancel") {
      return { ...doc, deletionState: "none", governanceState: "active" };
    }
    if (step === "request") {
      if (doc.governanceState === "legal_hold") return { ...doc, deletionState: "blocked_legal_hold" };
      return { ...doc, deletionState: "pending_approval", governanceState: "scheduled_deletion" };
    }
    if (step === "approve") {
      if (doc.deletionState === "pending_approval") return { ...doc, deletionState: "approved" };
      return doc;
    }
    if (step === "execute") {
      if (doc.governanceState === "legal_hold") return { ...doc, deletionState: "blocked_legal_hold" };
      return { ...doc, deletionState: "executed", governanceState: "scheduled_deletion" };
    }
    return doc;
  });

  const action =
    step === "request"
      ? "deletion_requested"
      : step === "approve"
        ? "deletion_approved"
        : step === "execute"
          ? "deletion_executed"
          : "governance_updated";

  accessLogStore = [
    {
      id: `dal-${Date.now()}`,
      documentId,
      actor: "Compliance Officer",
      action,
      at: new Date().toISOString().slice(0, 16).replace("T", " "),
    },
    ...accessLogStore,
  ];

  return documentStore.find((doc) => doc.id === documentId) ?? null;
}
