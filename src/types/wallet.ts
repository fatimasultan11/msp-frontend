export type WalletDocumentStatus = "ready" | "processing" | "missing";

export interface WalletDocument {
  id: string;
  title: string;
  type: "permit" | "visa" | "voucher" | "invoice" | "ticket";
  bookingReference: string;
  issuedAt: string;
  status: WalletDocumentStatus;
}

export interface WalletShareRecord {
  id: string;
  documentId: string;
  channel: "link" | "email" | "whatsapp";
  expiresAt: string;
  passcodeProtected: boolean;
  status: "active" | "revoked" | "expired";
}
