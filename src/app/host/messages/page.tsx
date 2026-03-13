"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CONVERSATIONS = [
  {
    id: "c1",
    guest: "Ahmed Ali",
    bookingRef: "MS-784592",
    lastMessage: "Can I check in 1 hour earlier?",
    unread: true,
  },
  {
    id: "c2",
    guest: "Fatima Khan",
    bookingRef: "MS-784591",
    lastMessage: "Thank you, all clear.",
    unread: false,
  },
  {
    id: "c3",
    guest: "Omar Farooq",
    bookingRef: "MS-784590",
    lastMessage: "Please share WiFi password.",
    unread: true,
  },
] as const;

const QUICK_REPLIES = [
  "Welcome! Check-in starts at 3:00 PM.",
  "WiFi details are available in your room guide.",
  "Thank you for staying with us.",
] as const;

export default function HostMessagesPage() {
  const [activeConversationId, setActiveConversationId] = useState<string>(CONVERSATIONS[0].id);
  const [message, setMessage] = useState("");
  const activeConversation = CONVERSATIONS.find((item) => item.id === activeConversationId) ?? CONVERSATIONS[0];

  return (
    <PageScaffold
      title="Host Messaging"
      description="Message guests, use quick replies, and track unread booking conversations."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Guest Inbox"
          description="In-app communication for booking support and check-in coordination."
        >
          <div className="grid gap-3 lg:grid-cols-[260px_1fr]">
            <aside className="space-y-2 rounded-lg border border-gray-200 p-2">
              {CONVERSATIONS.map((conv) => {
                const active = conv.id === activeConversationId;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full rounded-md border px-3 py-2 text-left text-sm ${
                      active ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-gray-900">{conv.guest}</p>
                      {conv.unread ? (
                        <span className="rounded-full bg-[#c9a86c] px-2 py-0.5 text-[10px] font-medium text-white">
                          new
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs text-gray-500">{conv.bookingRef}</p>
                    <p className="mt-1 truncate text-xs text-gray-600">{conv.lastMessage}</p>
                  </button>
                );
              })}
            </aside>

            <section className="rounded-lg border border-gray-200 p-3">
              <header className="border-b border-gray-200 pb-3">
                <p className="font-medium text-gray-900">{activeConversation.guest}</p>
                <p className="text-xs text-gray-500">{activeConversation.bookingRef}</p>
              </header>

              <div className="space-y-2 py-3 text-sm">
                <div className="max-w-[80%] rounded-md bg-gray-100 px-3 py-2 text-gray-700">
                  Can I check in early?
                </div>
                <div className="ml-auto max-w-[80%] rounded-md bg-[#1e5631] px-3 py-2 text-white">
                  We will try our best. I will confirm soon.
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-200 pt-3">
                <div className="flex flex-wrap gap-2">
                  {QUICK_REPLIES.map((template) => (
                    <button
                      key={template}
                      type="button"
                      className="rounded-full border border-gray-200 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-50"
                      onClick={() => setMessage(template)}
                    >
                      {template}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                  />
                  <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                    Send
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
