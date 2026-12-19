"use client";
import { useRef, useState } from "react";

/** "Copy" button next to the email address on the Contact page, with a short confirmation. */
export default function CopyEmail({ value }: { value: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  function show(m: string) {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 3200);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      show("Email address copied.");
    } catch {
      show("Press Ctrl+C or ⌘C to copy the address.");
    }
  }
  return (
    <>
      <button type="button" className="btn-link btn" style={{ padding: "4px 0" }} onClick={copy}>
        Copy
      </button>
      <div className="toast" role="status" hidden={!msg}>
        {msg}
      </div>
    </>
  );
}
