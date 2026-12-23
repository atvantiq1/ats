"use client";

import { useState } from "react";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { ToolResult } from "@/components/tools/ToolResult";

interface EmailMovePickerProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

type Source = "Gmail or Google Workspace" | "Microsoft 365 or Outlook" | "Email from my web host" | "No business email yet";

const STEPS: Record<Source, string[]> = {
  "Gmail or Google Workspace": ["We set up Zoho Mail on your domain", "We copy your existing emails across", "We switch your domain's mail records", "Your team starts using Zoho"],
  "Microsoft 365 or Outlook": ["We set up Zoho Mail on your domain", "We copy your mailboxes across", "We switch your domain's mail records", "Your team starts using Zoho"],
  "Email from my web host": ["We set up Zoho Mail on your domain", "We move your old mailboxes", "We switch your domain's mail records", "Your team starts using Zoho"],
  "No business email yet": ["We help you choose or connect a domain", "We set up Zoho Mail on it", "We create a mailbox for each person", "Your team starts using Zoho"],
};

/** How each starting point reads in the enquiry the sales team receives. */
const SUMMARY: Record<Source, string> = {
  "Gmail or Google Workspace": "move from Gmail or Google Workspace",
  "Microsoft 365 or Outlook": "move from Microsoft 365 or Outlook",
  "Email from my web host": "move from email at their web host",
  "No business email yet": "new business email (none yet)",
};

/** "Where is your email now?": shows the move to Zoho for that starting point. */
export function EmailMovePicker({ fallback }: EmailMovePickerProps) {
  const [source, setSource] = useState<Source>("Gmail or Google Workspace");
  const [users, setUsers] = useState("1 to 10");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <ChoiceChips
          label="1. Where is your email now?"
          options={(Object.keys(STEPS) as Source[]).map((item) => ({ value: item, label: item }))}
          value={source}
          onChange={setSource}
        />
        <ChoiceChips
          label="2. How many people need email?"
          options={["1 to 10", "11 to 50", "More than 50"].map((item) => ({ value: item, label: item }))}
          value={users}
          onChange={setUsers}
        />
        <ol className="grid gap-3">
          {STEPS[source].map((step, index) => (
            <li key={`${source}-${step}`} className="message-in flex items-center gap-3" style={{ animationDelay: `${index * 80}ms` }}>
              <span className="grid size-8 flex-none place-items-center rounded-full bg-tint font-display font-bold text-brand-strong">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <ToolResult
        heading="Your move to Zoho"
        title={source === "No business email yet" ? "New business email" : "Move to Zoho Mail"}
        lines={[
          { label: "Starting from", value: source },
          { label: "People", value: users },
        ]}
        summary={`Zoho request: ${SUMMARY[source]}, for ${users} people.`}
        service="Zoho"
        idPrefix="zoho"
        submitLabel="Plan my move"
        fallback={fallback}
      />
    </div>
  );
}
