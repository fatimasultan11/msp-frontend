"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { MANAGED_DOCUMENTS } from "@/data/mock/workflows";
import {
  generateShareLink,
  getDocumentAccessLogs,
  getManagedDocuments,
  mockVerifyLatest,
  orchestrateDocumentDeletion,
  updateDocumentGovernanceState,
  uploadDocument,
} from "@/lib/mock-services";
import type { DocumentAccessLog, ManagedDocument } from "@/types/workflows";

const docStyles = {
  verified: "bg-emerald-50 text-emerald-700",
  processing: "bg-blue-50 text-blue-700",
  rejected: "bg-red-50 text-red-700",
} as const;

const governanceStyles = {
  active: "bg-emerald-50 text-emerald-700",
  legal_hold: "bg-amber-50 text-amber-700",
  scheduled_deletion: "bg-red-50 text-red-700",
} as const;

const deletionStyles = {
  none: "bg-gray-100 text-gray-700",
  requested: "bg-blue-50 text-blue-700",
  pending_approval: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  executed: "bg-red-50 text-red-700",
  blocked_legal_hold: "bg-red-100 text-red-800",
} as const;

export default function DocumentsPage() {
  const [selectedFile, setSelectedFile] = useState("");
  const [documents, setDocuments] = useState<ManagedDocument[]>(MANAGED_DOCUMENTS);
  const [logs, setLogs] = useState<DocumentAccessLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [governanceBusyId, setGovernanceBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [deletionMode, setDeletionMode] = useState<"standard" | "strict_approval" | "legal_hold_first">(
    "strict_approval"
  );
  const [anonymizationMode, setAnonymizationMode] = useState<"off" | "pii_redaction" | "full_anonymize">(
    "pii_redaction"
  );

  useEffect(() => {
    async function loadDocs() {
      setError(null);
      setIsLoading(true);
      try {
        const [data, logData] = await Promise.all([getManagedDocuments(), getDocumentAccessLogs()]);
        setDocuments(data);
        setLogs(logData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load documents");
      } finally {
        setIsLoading(false);
      }
    }
    void loadDocs();
  }, []);

  async function handleUpload() {
    if (!selectedFile) return;
    setError(null);
    setShareLink(null);
    setIsUploading(true);
    try {
      const created = await uploadDocument(selectedFile);
      setDocuments((prev) => [created, ...prev]);
      const verified = await mockVerifyLatest(created.id);
      if (verified) {
        setDocuments((prev) => prev.map((doc) => (doc.id === verified.id ? verified : doc)));
      }
      setSelectedFile("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleGenerateLink() {
    if (!documents[0]) return;
    setError(null);
    setIsSharing(true);
    try {
      const link = await generateShareLink(documents[0].id);
      setShareLink(link);
      const logData = await getDocumentAccessLogs();
      setLogs(logData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create share link");
    } finally {
      setIsSharing(false);
    }
  }

  async function handleGovernanceChange(
    documentId: string,
    governanceState: "active" | "legal_hold" | "scheduled_deletion"
  ) {
    setGovernanceBusyId(documentId);
    setError(null);
    try {
      const updated = await updateDocumentGovernanceState(documentId, governanceState);
      if (updated) {
        setDocuments((prev) => prev.map((doc) => (doc.id === updated.id ? updated : doc)));
      }
      const logData = await getDocumentAccessLogs();
      setLogs(logData);
      setMessage(`Governance state updated to ${governanceState}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update governance state");
    } finally {
      setGovernanceBusyId(null);
    }
  }

  async function handleDeletionStep(
    documentId: string,
    step: "request" | "approve" | "execute" | "cancel"
  ) {
    setGovernanceBusyId(documentId);
    setError(null);
    try {
      const updated = await orchestrateDocumentDeletion(documentId, step);
      if (updated) {
        setDocuments((prev) => prev.map((doc) => (doc.id === updated.id ? updated : doc)));
      }
      const logData = await getDocumentAccessLogs();
      setLogs(logData);
      setMessage(
        step === "request"
          ? `Deletion requested for ${documentId}.`
          : step === "approve"
            ? `Deletion approved for ${documentId}.`
            : step === "execute"
              ? `Deletion executed for ${documentId}.`
              : `Deletion workflow cancelled for ${documentId}.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process deletion workflow");
    } finally {
      setGovernanceBusyId(null);
    }
  }

  return (
    <PageScaffold
      title="Document Management"
      description="Upload, verify, and share travel documents with secure mock workflows."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {message ? (
          <div className="lg:col-span-2 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
            {message}
          </div>
        ) : null}
        <PortalCard title="Upload Document" description="Accepted formats: PDF, JPG, PNG.">
          <div className="space-y-3">
            <input
              type="file"
              className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              onChange={(e) => setSelectedFile(e.target.files?.[0]?.name ?? "")}
            />
            {selectedFile ? (
              <p className="text-xs text-gray-600">Selected: {selectedFile}</p>
            ) : null}
            <Button
              className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              disabled={!selectedFile || isUploading}
              onClick={() => void handleUpload()}
            >
              {isUploading ? "Uploading..." : "Upload and Verify"}
            </Button>
          </div>
        </PortalCard>

        <PortalCard title="Secure Sharing" description="Generate temporary links with passcode.">
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Link expiry: 24 hours</p>
            <p>• Passcode sent via SMS</p>
            <p>• Access logs recorded in audit trail</p>
          </div>
          <div className="mt-3">
            <Button
              variant="outline"
              className="rounded-lg"
              onClick={() => void handleGenerateLink()}
              disabled={isSharing || !documents.length}
            >
              {isSharing ? "Generating..." : "Generate Share Link"}
            </Button>
          </div>
          {shareLink ? (
            <p className="mt-2 rounded-md border border-gray-200 bg-gray-50 p-2 text-xs text-gray-700">
              {shareLink}
            </p>
          ) : null}
        </PortalCard>

        <PortalCard
          title="Document Status Tracker"
          description="Current verification and processing status."
          className="lg:col-span-2"
        >
          <div className="mb-3 rounded-lg border border-gray-200 bg-white p-3 text-xs">
            <p className="font-medium text-gray-900">Deletion Orchestration Policy</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["standard", "strict_approval", "legal_hold_first"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDeletionMode(mode)}
                  className={`rounded-md border px-2 py-1 ${
                    deletionMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
          {isLoading ? <LoadingState rows={3} /> : null}
          {!isLoading ? <div className="space-y-2">
            {documents.map((document) => (
              <article key={document.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{document.name}</p>
                    <p className="text-xs text-gray-500">
                      {document.category} • Uploaded {document.uploadedAt}
                    </p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${docStyles[document.status]}`}>
                    {document.status}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                    Retention: {document.retentionClass ?? "n/a"}
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                    Until: {document.retentionUntil ?? "n/a"}
                  </span>
                  <span
                    className={`rounded-full px-2 py-1 ${
                      governanceStyles[document.governanceState ?? "active"]
                    }`}
                  >
                    {document.governanceState ?? "active"}
                  </span>
                  <span
                    className={`rounded-full px-2 py-1 ${
                      deletionStyles[document.deletionState ?? "none"]
                    }`}
                  >
                    deletion: {document.deletionState ?? "none"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500">Last accessed: {document.lastAccessedAt ?? "n/a"}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id}
                    onClick={() => void handleGovernanceChange(document.id, "active")}
                  >
                    Set Active
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs border-amber-300 text-amber-700 hover:bg-amber-50"
                    disabled={governanceBusyId === document.id}
                    onClick={() => void handleGovernanceChange(document.id, "legal_hold")}
                  >
                    Apply Legal Hold
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs border-red-300 text-red-700 hover:bg-red-50"
                    disabled={governanceBusyId === document.id}
                    onClick={() => void handleGovernanceChange(document.id, "scheduled_deletion")}
                  >
                    Schedule Deletion
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id}
                    onClick={() => void handleDeletionStep(document.id, "request")}
                  >
                    Request Delete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id || deletionMode === "standard"}
                    onClick={() => void handleDeletionStep(document.id, "approve")}
                  >
                    Approve Delete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs border-red-300 text-red-700 hover:bg-red-50"
                    disabled={governanceBusyId === document.id || deletionMode === "strict_approval"}
                    onClick={() => void handleDeletionStep(document.id, "execute")}
                  >
                    Execute Delete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id}
                    onClick={() => void handleDeletionStep(document.id, "cancel")}
                  >
                    Cancel Flow
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id}
                    onClick={() =>
                      setMessage(
                        `Anonymization (${anonymizationMode.replaceAll("_", " ")}) applied to ${document.id} in mock mode.`
                      )
                    }
                  >
                    Apply Anonymization
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    disabled={governanceBusyId === document.id}
                    onClick={() => setMessage(`Deletion attestation generated for ${document.id} (mock).`)}
                  >
                    Generate Attestation
                  </Button>
                </div>
              </article>
            ))}
          </div> : null}
        </PortalCard>
        <PortalCard title="Anonymisation Policy Pack" description="PII masking profile before retention expiry/deletion.">
          <div className="space-y-2 text-sm">
            <label className="space-y-1 text-xs text-gray-600">
              <span>Policy mode</span>
              <select
                value={anonymizationMode}
                onChange={(e) => setAnonymizationMode(e.target.value as typeof anonymizationMode)}
                className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
              >
                <option value="off">Off</option>
                <option value="pii_redaction">PII Redaction</option>
                <option value="full_anonymize">Full Anonymize</option>
              </select>
            </label>
            <p className="text-xs text-gray-600">
              {anonymizationMode === "off"
                ? "No anonymisation transformation applied."
                : anonymizationMode === "pii_redaction"
                  ? "PII redaction pack masks passport/contact fields while preserving audit references."
                  : "Full anonymization pack removes direct identifiers and keeps aggregate retention metadata only."}
            </p>
          </div>
        </PortalCard>

        <PortalCard title="Document Access Audit Log" description="Immutable access trail for governance actions." className="lg:col-span-2">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead className="text-gray-500">
                <tr>
                  <th className="px-2 py-2">Document</th>
                  <th className="px-2 py-2">Actor</th>
                  <th className="px-2 py-2">Action</th>
                  <th className="px-2 py-2">At</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-t border-gray-100">
                    <td className="px-2 py-2 text-gray-900">{log.documentId}</td>
                    <td className="px-2 py-2 text-gray-700">{log.actor}</td>
                    <td className="px-2 py-2 text-gray-700">{log.action}</td>
                    <td className="px-2 py-2 text-gray-500">{log.at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
