"use client";

import { useState } from "react";

/* copies the address on click and briefly says "copied" */
export default function CopyEmail({ email, className }: { email: string; className: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async (e: React.MouseEvent) => {
    e.preventDefault(); // before any await, or the mail app still opens
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <a href={`mailto:${email}`} onClick={copy} title={email} className={className}>
      {copied ? "copied" : "email"}
    </a>
  );
}
