"use client";

import { useState } from "react";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { NumberStepper } from "@/components/tools/NumberStepper";
import { ToolResult } from "@/components/tools/ToolResult";

interface AmcBuilderProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

type Visits = "Monthly" | "Quarterly" | "On call only" | "Permanent engineer on site";

/** "Build your AMC": the visitor lists what needs covering and how often we should visit. */
export function AmcBuilder({ fallback }: AmcBuilderProps) {
  const [computers, setComputers] = useState(15);
  const [servers, setServers] = useState(1);
  const [printers, setPrinters] = useState(2);
  const [network, setNetwork] = useState<"Yes" | "No">("Yes");
  const [visits, setVisits] = useState<Visits>("Monthly");

  const devices = computers + servers + printers;
  const lines = [
    { label: "Computers and laptops", value: String(computers) },
    { label: "Servers", value: String(servers) },
    { label: "Printers and scanners", value: String(printers) },
    { label: "Network and Wi-Fi", value: network === "Yes" ? "Covered" : "Not needed" },
    { label: "Support", value: visits },
  ];
  const summary = `IT AMC request: ${computers} computers/laptops, ${servers} server(s), ${printers} printer(s), network ${network === "Yes" ? "included" : "not included"}, support ${visits.toLowerCase()}.`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <div className="flex flex-wrap gap-8">
          <NumberStepper label="Computers and laptops" value={computers} onChange={setComputers} max={2000} />
          <NumberStepper label="Servers" value={servers} onChange={setServers} max={100} />
          <NumberStepper label="Printers and scanners" value={printers} onChange={setPrinters} max={200} />
        </div>
        <ChoiceChips
          label="Cover the network and Wi-Fi too?"
          options={[
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" },
          ]}
          value={network}
          onChange={setNetwork}
        />
        <ChoiceChips
          label="How should we support you?"
          options={[
            { value: "Monthly", label: "Monthly" },
            { value: "Quarterly", label: "Quarterly" },
            { value: "On call only", label: "On call only" },
            { value: "Permanent engineer on site", label: "Permanent engineer on site" },
          ]}
          value={visits}
          onChange={setVisits}
        />
        <p className="text-sm text-muted">Every contract includes on-call support. You know exactly what is covered before you sign.</p>
      </div>

      <ToolResult
        heading="Your AMC"
        title={`${devices} devices covered`}
        lines={lines}
        summary={summary}
        service="IT AMC"
        idPrefix="amc"
        submitLabel="Get my AMC quote"
        fallback={fallback}
      />
    </div>
  );
}
