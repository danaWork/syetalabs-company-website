"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";

type Props = {
  whatsappNumber?: string; // E.g., +14155552671
  email?: string; // E.g., hello@syetalabs.com
  presetMessage?: string; // Optional prefilled message
  phoneNumber?: string; // E.g., +14155552671
};

export default function ContactQuickCard({
  whatsappNumber = "+0000000000",
  email = "contact@syetalabs.org",
  presetMessage = "Hi Syeta Labs, I'd like to connect.",
  phoneNumber = "+0000000000",
}: Props) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (!cardRef.current) return;
      if (!cardRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", onClickOutside);
    }
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  const encodedMsg = encodeURIComponent(presetMessage);
  const mailHref = `mailto:${email}?subject=${encodeURIComponent(
    "Inquiry"
  )}&body=${encodedMsg}`;
  const telHref = `tel:${phoneNumber}`;

  return (
    <div className="fixed right-6 bottom-6 z-50" ref={cardRef}>
      <Button
        variant="primary"
        onClick={() => setOpen((v) => !v)}
        style={{
          borderRadius: "16px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.2)",
          paddingLeft: "16px",
          paddingRight: "16px",
        }}
      >
        <span className="flex items-center gap-2">
          <Image src="/assets/contact_us.svg" alt="Contact us" width={20} height={20} />
          Contact us
        </span>
      </Button>

      {open && (
        <div
          className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl border border-gray-200 w-60 p-3"
          role="dialog"
          aria-label="Quick contact options"
        >
          <div className="flex flex-col gap-2">
            {/* WhatsApp option removed */}

            <a
              href="/contact"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <Image src="/assets/contact_us.svg" alt="Contact form" width={20} height={20} style={{ filter: "brightness(0) saturate(100%) invert(26%) sepia(38%) saturate(476%) hue-rotate(158deg)" }} />
              <div>
                <div className="text-sm font-semibold text-[#244853]">Contact Form</div>
                <div className="text-xs text-gray-600">Send us a message</div>
              </div>
            </a>

            <a
              href={mailHref}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden
              >
                <path
                  fill="#244853"
                  d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"
                />
              </svg>
              <div>
                <div className="text-sm font-semibold text-[#244853]">Email</div>
                <div className="text-xs text-gray-600">contact@syetalabs.org</div>
              </div>
            </a>

            <a
              href={telHref}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden
              >
                <path
                  fill="#244853"
                  d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.56 0 1 .44 1 1V21c0 .56-.44 1-1 1C11.4 22 2 12.6 2 3c0-.56.44-1 1-1h3.5c.56 0 1 .44 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.24 1.02l-2.21 2.2Z"
                />
              </svg>
              <div>
                <div className="text-sm font-semibold text-[#244853]">Phone</div>
                <div className="text-xs text-gray-600">{phoneNumber}</div>
              </div>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
