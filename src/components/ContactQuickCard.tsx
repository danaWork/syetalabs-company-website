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

function formatWhatsAppNumber(num?: string) {
  if (!num) return "";
  // wa.me expects digits only, no plus or spaces
  return (num || "").replace(/[^0-9]/g, "");
}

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

  const waNumber = formatWhatsAppNumber(whatsappNumber);
  const encodedMsg = encodeURIComponent(presetMessage);

  const whatsappHref = waNumber
    ? `https://wa.me/${waNumber}?text=${encodedMsg}`
    : `https://wa.me/?text=${encodedMsg}`;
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
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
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
                  fill="#25D366"
                  d="M12 2C6.48 2 2 6.26 2 11.5c0 2.02.65 3.9 1.76 5.44L3 22l5.24-1.72A10.06 10.06 0 0 0 12 21c5.52 0 10-4.26 10-9.5S17.52 2 12 2Zm0 17.5c-1.4 0-2.72-.36-3.88-1.05l-.28-.16-3.08.99.99-3.01-.18-.3A7.49 7.49 0 1 1 19.5 11.5c0 4.14-3.36 7.5-7.5 7.5Zm4.26-5.38c-.23-.12-1.36-.67-1.57-.74-.21-.08-.36-.12-.53.12-.16.24-.61.74-.75.9-.14.16-.28.18-.52.06-.23-.12-.98-.36-1.86-1.15-.69-.61-1.15-1.36-1.29-1.59-.13-.24-.01-.36.11-.48.12-.12.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.27-.73-1.75-.19-.46-.39-.39-.53-.39h-.45c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.01s.86 2.33 1 2.49c.12.16 1.69 2.58 4.1 3.52 1.43.55 2 .6 2.73.51.44-.06 1.36-.55 1.55-1.08.19-.53.19-.98.13-1.08-.06-.1-.21-.16-.44-.28Z"
                />
              </svg>
              <div>
                <div className="text-sm font-semibold text-[#244853]">WhatsApp</div>
                <div className="text-xs text-gray-600">Chat with us</div>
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
