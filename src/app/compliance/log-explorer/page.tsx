"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import {
  getImmutableAuditEntries,
  verifyImmutableAuditChain,
  type ImmutableAuditEntry,
} from "@/lib/mock-services";

export default function ComplianceLogExplorerPage() {
  const [entries, setEntries] = useState<ImmutableAuditEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    async function load() {
      setError(null);
      setIsLoading(true);
      try {
        setEntries(await getImmutableAuditEntries());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load immutable logs");
      } finally {
        setIsLoading(false);
      }
    }
    void load();
  }, []);

  async function onVerifyChain() {
    setError(null);
    setVerifyMessage(null);
    setIsVerifying(true);
    try {
      const result = await verifyImmutableAuditChain();
      setVerifyMessage(
        result.valid
          ? `Integrity valid. ${result.checked} records verified.`
          : `Integrity check failed across ${result.checked} records.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to verify chain");
    } finally {
      setIsVerifying(false);
    }
  }

  return (
    <PageScaffold
      title="Immutable Log Explorer"
      description="Append-only audit exploration with hash chain verification controls."
    >
      <RoleGuard allowed={["compliance"]}>
        <RoleWorkspace
          role="compliance"
          title="Audit Chain Explorer"
          description="Inspect previous-hash linkage and verify tamper-evidence in mock mode."
        >
          <div className="mb-3 flex items-center gap-2">
            <Button
              size="sm"
              className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void onVerifyChain()}
              disabled={isVerifying}
            >
              {isVerifying ? "Verifying..." : "Verify Chain"}
            </Button>
            {verifyMessage ? <p className="text-xs text-emerald-700">{verifyMessage}</p> : null}
          </div>

          {isLoading ? <LoadingState rows={3} /> : null}
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}

          {!isLoading && !error ? (
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Timestamp</th>
                    <th className="px-2 py-2">Action</th>
                    <th className="px-2 py-2">Resource</th>
                    <th className="px-2 py-2">Prev Hash</th>
                    <th className="px-2 py-2">Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-700">{entry.timestamp}</td>
                      <td className="px-2 py-2 text-gray-900">{entry.action}</td>
                      <td className="px-2 py-2 text-gray-700">{entry.resource}</td>
                      <td className="px-2 py-2 font-mono text-[11px] text-gray-500">{entry.previousHash}</td>
                      <td className="px-2 py-2 font-mono text-[11px] text-gray-700">{entry.hash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
