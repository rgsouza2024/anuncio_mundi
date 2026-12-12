"use client";

import { useEffect, useRef, useState } from "react";

type WhatsAppContact = {
  id: string;
  label: string;
  phone: string;
  href: string;
};

type WhatsAppFloatProps = {
  contacts: readonly WhatsAppContact[];
};

export function WhatsAppFloat({ contacts }: WhatsAppFloatProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="whatsapp-float-wrap">
      {open ? (
        <div
          id="whatsapp-menu"
          className="whatsapp-menu"
          role="region"
          aria-label="Contatos pelo WhatsApp"
        >
          <p className="whatsapp-menu-title">Falar pelo WhatsApp</p>
          <ul className="whatsapp-menu-list">
            {contacts.map((contact) => (
              <li key={contact.id}>
                <a
                  className="whatsapp-menu-link"
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <span>{contact.label}</span>
                  <strong>{contact.phone}</strong>
                  <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <button
        ref={buttonRef}
        type="button"
        className={`whatsapp-float ${open ? "is-open" : ""}`}
        aria-label="Escolher contato pelo WhatsApp"
        aria-expanded={open}
        aria-controls="whatsapp-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {!open ? (
          <span className="whatsapp-label" aria-hidden="true">
            Falar pelo WhatsApp
          </span>
        ) : null}
        <svg aria-hidden="true" viewBox="0 0 32 32" focusable="false">
          <path d="M16.04 3A12.92 12.92 0 0 0 5.05 22.72L3.2 29l6.45-1.8A12.96 12.96 0 1 0 16.04 3Zm0 23.58c-2.17 0-4.3-.59-6.14-1.7l-.44-.26-3.82 1.06 1.02-3.73-.29-.46A10.53 10.53 0 1 1 16.04 26.58Zm5.78-7.9c-.31-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.31-.81 1.03-1 1.24-.18.21-.36.24-.68.08-.31-.16-1.33-.49-2.53-1.56a9.48 9.48 0 0 1-1.75-2.17c-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.06-.4-.02-.55-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.39-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.8.76.32 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.87-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </button>
    </div>
  );
}
