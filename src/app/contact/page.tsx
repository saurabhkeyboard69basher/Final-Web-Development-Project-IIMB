"use client";

import React, { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Paper } from "@/components/Paper";
import { ASSETS } from "@/lib/assets";

function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={`relative aspect-square h-[1em] max-h-full w-max animate-[spin_3s_linear_infinite] ${className ?? ""}`}
    >
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className="absolute left-0 top-0 h-full w-full animate-[spin_1s_theme(transitionTimingFunction.in-out-cubic)_infinite] rounded-full border-[2px] border-current [animation-delay:var(--delay)] [clip-path:inset(0_30%_50%_30%)]"
          style={{ "--delay": `${0.035 * i}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

// Replace with your WhatsApp number (with country code, no +) and email address
const WHATSAPP_NUMBER = "919717526240";
const CONTACT_EMAIL = "hello@headsupfortails.com";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setStatus("pending");
    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setStatus("success");
    }, 400);
  }

  return (
    <div className="relative flex min-h-lvh flex-col">
      <div className="absolute inset-0">
        <Paper topTear bottomTear />
      </div>

      <section className="relative flex flex-grow flex-col items-center justify-center gap-[--padding] p-[--padding]">
        <h1 className="h1 text-center">Contact Us</h1>

        <form className="w-full max-w-[480px]" onSubmit={handleSubmit}>
          <div
            className="[perspective:69px]"
            onChange={() => {
              if (status !== "pending") setStatus("idle");
            }}
          >
            <div className="flex flex-col gap-[--gap] bg-[#dadada] p-[--padding] [transform-style:preserve-3d] [transform:rotateX(0.5deg)_rotateZ(-2deg)] max-sm:gap-5 max-sm:p-14 max-sm:pb-3.5">
              <label className="flex flex-col gap-2 [--x:10px] [transform-style:preserve-3d] [transform:rotateX(-1deg)_rotateY(-1deg)_translateX(var(--x))_translateZ(10px)] max-sm:[--x:0px]">
                Name
                <input
                  className="h-14 p-5 leading-[0.7] shadow-md"
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="flex flex-col gap-2 [--x:-10px] [transform-style:preserve-3d] [transform:rotateX(-1deg)_rotateY(1deg)_translateX(var(--x))_translateZ(10px)] max-sm:[--x:0px]">
                Email
                <input
                  className="h-14 p-5 leading-[0.7] shadow-md"
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="flex flex-col gap-2 [--x:10px] [transform-style:preserve-3d] [transform:rotateX(1deg)_rotateY(-1deg)_translateX(var(--x))_translateZ(10px)] max-sm:[--x:0px]">
                Message
                <textarea
                  className="h-14 min-h-14 resize-y overflow-hidden p-5 leading-[0.7] shadow-md"
                  name="message"
                  placeholder="Type your message"
                  required
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.style.height = "";
                    el.style.height = `${el.scrollHeight}px`;
                  }}
                />
              </label>

              <div className="flex flex-col gap-2 [transform-style:preserve-3d] [transform:translateZ(10px)]">
                {status === "success" && (
                  <p className="text-center text-sm">
                    Opening WhatsApp! You can also{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="underline"
                    >
                      email us directly
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  className="group relative flex h-[56px] w-full max-w-screen-sm items-center justify-center drop-shadow-md transition-transform duration-500 ease-out-quint hover:-rotate-2"
                >
                  <img
                    className="absolute left-0 top-0 h-full w-full"
                    src={ASSETS.submitSvg.src}
                    width={ASSETS.submitSvg.width}
                    height={ASSETS.submitSvg.height}
                    alt=""
                  />
                  <div className="relative flex w-max items-center gap-3">
                    <span className="text-3xl text-bg-1">Submit</span>
                    {status === "pending" ? (
                      <Spinner className="h-[0.7em] text-bg-1" />
                    ) : (
                      <SendHorizontal className="block h-[0.7em] w-auto text-bg-1 group-hover:animate-bounce-elastic" />
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
