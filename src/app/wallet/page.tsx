"use client";

import { DownloadSimple, FileArrowDown } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { StatusBadge } from "@/components/pilgrim/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  createWalletShare,
  downloadAllWalletDocuments,
  downloadWalletDocument,
  getWalletDocuments,
  getWalletShares,
  revokeWalletShare,
} from "@/lib/mock-services";
import type { WalletDocument, WalletShareRecord } from "@/types/wallet";

export default function WalletPage() {
  const [simulatedState, setSimulatedState] = useState<"default" | "loading" | "empty" | "error">("default");
  const [documents, setDocuments] = useState<WalletDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [shares, setShares] = useState<WalletShareRecord[]>([]);
  const [shareDocId, setShareDocId] = useState<string | null>(null);
  const [shareChannel, setShareChannel] = useState<"link" | "email" | "whatsapp">("link");
  const [sharePasscode, setSharePasscode] = useState(true);
  const [shareExpiryHours, setShareExpiryHours] = useState(24);
  const [shareActionId, setShareActionId] = useState<string | null>(null);

  useEffect(() => {
    async function loadDocs() {
      setError(null);
      setIsLoading(true);
      try {
        const [data, shareData] = await Promise.all([getWalletDocuments(), getWalletShares()]);
        setDocuments(data);
        setShares(shareData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Wallet documents failed to load");
      } finally {
        setIsLoading(false);
      }
    }
    void loadDocs();
  }, []);

  async function handleDownload(id: string) {
    setError(null);
    setMessage(null);
    setDownloadingId(id);
    try {
      const result = await downloadWalletDocument(id);
      setMessage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Download failed");
    } finally {
      setDownloadingId(null);
    }
  }

  async function handleCreateShare(documentId: string) {
    setError(null);
    setMessage(null);
    setShareActionId(documentId);
    try {
      const created = await createWalletShare({
        documentId,
        channel: shareChannel,
        passcodeProtected: sharePasscode,
        expiresInHours: shareExpiryHours,
      });
      setShares((prev) => [created, ...prev]);
      setMessage(`Secure share created for ${documentId} via ${shareChannel}.`);
      setShareDocId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Secure share failed");
    } finally {
      setShareActionId(null);
    }
  }

  async function handleRevokeShare(shareId: string) {
    setError(null);
    setMessage(null);
    setShareActionId(shareId);
    try {
      const updated = await revokeWalletShare(shareId);
      if (updated) setShares((prev) => prev.map((item) => (item.id === shareId ? updated : item)));
      setMessage(`Share ${shareId} revoked.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to revoke share");
    } finally {
      setShareActionId(null);
    }
  }

  async function handleDownloadAll() {
    setError(null);
    setMessage(null);
    setIsDownloadingAll(true);
    try {
      const result = await downloadAllWalletDocuments();
      setMessage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bulk download failed");
    } finally {
      setIsDownloadingAll(false);
    }
  }

  return (
    <PageScaffold
      title="Digital Nusk Wallet"
      description="Access permits, confirmations, invoices, and travel documents in one secure place."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["default", "loading", "empty", "error"] as const).map((state) => (
            <Button
              key={state}
              type="button"
              size="sm"
              variant={simulatedState === state ? "default" : "outline"}
              className="rounded-md"
              onClick={() => setSimulatedState(state)}
            >
              {state}
            </Button>
          ))}
        </div>

        <PortalCard
          title="Documents"
          description="All booking-linked documents with status and quick actions."
          action={
            <Button
              variant="outline"
              className="rounded-lg"
              onClick={() => void handleDownloadAll()}
              disabled={isDownloadingAll || !documents.length}
            >
              <FileArrowDown className="mr-1 size-4" />
              {isDownloadingAll ? "Preparing..." : "Download All"}
            </Button>
          }
        >
          {simulatedState === "loading" || isLoading ? <LoadingState rows={4} /> : null}

          {simulatedState === "error" || error ? (
            <ErrorState message={error ?? "Wallet documents failed to load. Please retry preview."} />
          ) : null}

          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}

          {simulatedState === "empty" || (!isLoading && !documents.length) ? (
            <EmptyState
              title="No documents available"
              message="Once your booking and permit are issued, files will appear here."
            />
          ) : null}

          {simulatedState === "default" && !isLoading && !error && documents.length > 0 ? (
            <div className="space-y-2">
              {documents.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 p-3"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                  <p className="text-xs text-gray-600">
                    {doc.bookingReference} • Issued {doc.issuedAt}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={doc.status} />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-md text-[#1e5631]"
                    disabled={doc.status !== "ready"}
                    onClick={() => void handleDownload(doc.id)}
                  >
                    <DownloadSimple className="mr-1 size-4" />
                    {downloadingId === doc.id ? "Downloading..." : "Download"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-md"
                    disabled={doc.status !== "ready"}
                    onClick={() => setShareDocId(doc.id)}
                  >
                    Secure Share
                  </Button>
                </div>
                {shareDocId === doc.id ? (
                  <div className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs">
                    <div className="grid gap-2 sm:grid-cols-3">
                      <label className="space-y-1">
                        <span className="text-gray-600">Channel</span>
                        <select
                          value={shareChannel}
                          onChange={(e) => setShareChannel(e.target.value as typeof shareChannel)}
                          className="h-8 w-full rounded-md border border-gray-200 px-2"
                        >
                          <option value="link">Secure link</option>
                          <option value="email">Email</option>
                          <option value="whatsapp">WhatsApp</option>
                        </select>
                      </label>
                      <label className="space-y-1">
                        <span className="text-gray-600">Expiry (hours)</span>
                        <input
                          type="number"
                          min={1}
                          max={168}
                          value={shareExpiryHours}
                          onChange={(e) => setShareExpiryHours(Number(e.target.value))}
                          className="h-8 w-full rounded-md border border-gray-200 px-2"
                        />
                      </label>
                      <label className="flex items-end gap-2">
                        <input
                          type="checkbox"
                          checked={sharePasscode}
                          onChange={(e) => setSharePasscode(e.target.checked)}
                        />
                        Passcode protect
                      </label>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Button
                        size="sm"
                        className="h-8 rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                        onClick={() => void handleCreateShare(doc.id)}
                        disabled={shareActionId === doc.id}
                      >
                        {shareActionId === doc.id ? "Creating..." : "Create Share"}
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 rounded-md" onClick={() => setShareDocId(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : null}
              </article>
              ))}
            </div>
          ) : null}
        </PortalCard>

        <PortalCard
          title="Secure Share Activity"
          description="Track active, revoked, and expiring links for permits and travel documents."
        >
          {!shares.length ? (
            <p className="text-sm text-gray-600">No shared documents yet.</p>
          ) : (
            <div className="space-y-2">
              {shares.map((share) => (
                <article key={share.id} className="rounded-lg border border-gray-200 p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{share.id}</p>
                      <p className="text-gray-600">
                        Doc: {share.documentId} • {share.channel} • Expires {new Date(share.expiresAt).toLocaleString()}
                      </p>
                      <p className="text-gray-500">
                        {share.passcodeProtected ? "Passcode protected" : "No passcode"} • {share.status}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 rounded-md"
                      disabled={share.status !== "active" || shareActionId === share.id}
                      onClick={() => void handleRevokeShare(share.id)}
                    >
                      {shareActionId === share.id ? "Revoking..." : "Revoke"}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
