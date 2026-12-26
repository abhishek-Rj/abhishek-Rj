"use client";

import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";

const ENDPOINT = "https://backend.abhishekr2077.workers.dev/contact";

type Status = "idle" | "invalid" | "sending" | "sent" | "failed";

const notes: Record<Status, string> = {
  idle: "",
  invalid: "That email address doesn't look right.",
  sending: "",
  sent: "Sent. Thanks for writing.",
  failed: "That didn't send. Your message is still here, so try again.",
};

/**
 * A paragraph whose "send a message" words open a small dialog in place. The
 * card's title lands exactly on the clicked words, so its position is measured
 * from the button. The parent section must be the positioned ancestor.
 */
export function MessageDialog({ label, before, after }: { label: string; before: ReactNode; after: ReactNode }) {
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const emailField = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState({ x: 24, y: 0, from: 17, width: 120 });
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function show() {
    const btn = button.current;
    const card = box.current;
    const section = btn?.offsetParent;
    if (!btn || !card || !section) return;
    const left = section.getBoundingClientRect().left;
    const viewport = document.documentElement.clientWidth;
    const x = Math.max(12 - left, Math.min(btn.offsetLeft - 17, viewport - 12 - card.offsetWidth - left));
    setPlace({ x, y: btn.offsetTop - 17, from: btn.offsetLeft - x, width: btn.offsetWidth });
    if (status !== "sending") setStatus("idle");
    setOpen(true);
  }

  function hide() {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!box.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    // On touch, focus the card and not the field, so the keyboard stays down.
    const touch = matchMedia("(pointer: coarse)").matches;
    const timer = setTimeout(() => (touch ? box : emailField).current?.focus({ preventScroll: true }), 80);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
      clearTimeout(timer);
    };
  }, [open]);

  async function send(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("invalid");
      emailField.current?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), message: message.trim() || undefined }),
      });
      // Validation errors come back as status 200 without success.
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("Not sent");
      setEmail("");
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const style = { left: place.x, top: place.y, "--from": `${place.from}px`, "--bw": `${place.width}px` } as CSSProperties;

  return (
    <>
      <p className="para">
        {before}
        <button ref={button} type="button" className="t link-btn" aria-haspopup="dialog" aria-expanded={open} onClick={() => (open ? hide() : show())}>
          {label}
        </button>
        {after}
      </p>
      <div ref={box} className="dlg" role="dialog" aria-label="Send a message" tabIndex={-1} data-open={open ? "yes" : "no"} style={style}>
        <div className="split">
          <span aria-hidden="true" className="dlg-title">
            {label}
          </span>
          <button type="button" className="b icon-btn dlg-close" aria-label="Close" onClick={hide}>
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <form className="flds" noValidate onSubmit={send}>
          <input
            ref={emailField}
            className="fld"
            type="email"
            name="email"
            autoComplete="email"
            aria-label="Email address"
            aria-invalid={status === "invalid"}
            aria-describedby="message-note"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea className="fld" name="message" rows={4} aria-label="Message" placeholder="Leave a message..." value={message} onChange={(e) => setMessage(e.target.value)} />
          <button type="submit" className="send" aria-disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </button>
          <p id="message-note" className="dlg-note" role="status">
            {notes[status]}
          </p>
        </form>
      </div>
    </>
  );
}
