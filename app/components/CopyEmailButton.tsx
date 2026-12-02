"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email} to clipboard`}
      className="border-b border-[#2c2c29] pb-1 text-xs font-light uppercase tracking-[0.2em] text-[#8d8b84] transition-colors hover:border-[#eae7e0] hover:text-[#eae7e0]"
    >
      {copied ? "Copied" : "Copy Address"}
    </button>
  );
}
