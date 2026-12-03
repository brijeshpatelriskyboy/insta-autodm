"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const greeting = "Hi, I am here to chat";
const offerSessionKey = "comment2dm:chat-lite-offer";
const launcherStyle = `
  .chatzy-chatbot-wrapper {
    --chatzy-z-index: 999999999;
    --chatzy-chatbot-mobile-z-index: 9999999999;
    margin: 0;
    right: 16px;
    bottom: 16px;
  }
  .chatzy-chatbot-icon {
    position: relative;
    width: 52px !important;
    height: 52px !important;
    overflow: visible;
  }
  .chatzy-chatbot-icon img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
  .comment2dm-chat-greeting {
    position: absolute;
    right: calc(100% + 8px);
    top: 50%;
    transform: translateY(-50%);
    width: max-content;
    max-width: calc(100vw - 100px);
    padding: 8px 12px;
    border: 1px solid #ddd6fe;
    border-radius: 12px;
    background: #fff;
    color: #0f172a;
    box-shadow: 0 2px 8px #0f172a1a;
    font: 600 13px/1.4 system-ui, sans-serif;
  }
  .chatzy-chatbot-icon:focus-visible { outline: 2px solid #7c3aed !important; outline-offset: 3px; }
  .chatzy-message-bubble-wrap { display: none !important; }
  .chatzy-chatbot-container {
    box-sizing: border-box;
    min-width: 0;
    width: min(400px, calc(100vw - 48px));
  }
`;

export function ChatzyWidget() {
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const [showOffer, setShowOffer] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let shadowObserver: MutationObserver | undefined;

    function connect() {
      const root = document.getElementById("chatzy-shadow-host")?.shadowRoot;
      if (!root) return;

      if (!root.getElementById("comment2dm-chatzy-styles")) {
        const style = document.createElement("style");
        style.id = "comment2dm-chatzy-styles";
        style.textContent = launcherStyle;
        root.appendChild(style);
      }

      function findLauncher() {
        const launcher = root?.querySelector<HTMLButtonElement>(".chatzy-chatbot-icon");
        if (!launcher) return;

        shadowObserver?.disconnect();
        launcherRef.current = launcher;
        launcher.setAttribute("aria-label", greeting);
        if (!launcher.querySelector(".comment2dm-chat-greeting")) {
          const label = document.createElement("span");
          label.className = "comment2dm-chat-greeting";
          label.textContent = greeting;
          launcher.appendChild(label);
        }
        launcher.addEventListener("click", dismissOffer);

        timer = setTimeout(() => {
          try {
            if (sessionStorage.getItem(offerSessionKey)) return;
            sessionStorage.setItem(offerSessionKey, "shown");
          } catch {
            // The offer still works if the browser blocks session storage.
          }
          setShowOffer(true);
        }, 3500);
      }

      pageObserver.disconnect();
      shadowObserver = new MutationObserver(findLauncher);
      shadowObserver.observe(root, { childList: true, subtree: true });
      findLauncher();
    }

    function dismissOffer() {
      clearTimeout(timer);
      setShowOffer(false);
      try {
        sessionStorage.setItem(offerSessionKey, "shown");
      } catch {
        // Closing chat does not depend on storage.
      }
    }

    const pageObserver = new MutationObserver(connect);
    pageObserver.observe(document.body, { childList: true });
    connect();

    return () => {
      clearTimeout(timer);
      pageObserver.disconnect();
      shadowObserver?.disconnect();
      launcherRef.current?.removeEventListener("click", dismissOffer);
      launcherRef.current = null;
    };
  }, []);

  return (
    <>
      <Script
        id="30569290-4ee8-4ff7-b4d1-4160dc097da7"
        className="chatzy_widget_script"
        src="https://chatzy-kb-store.s3.amazonaws.com/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c"
        strategy="lazyOnload"
      />
      {showOffer && (
        <aside
          aria-label="Comment2DM Lite offer"
          className="fixed right-4 bottom-[80px] z-[999999998] w-[280px] max-w-[calc(100vw_-_32px)] rounded-2xl border border-brand-200 bg-white p-4 pr-11 text-slate-900 shadow-lg"
        >
          <button
            type="button"
            aria-label="Dismiss Lite offer"
            className="absolute top-1 right-1 grid size-10 place-items-center rounded-full text-slate-600 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600"
            onClick={() => setShowOffer(false)}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
          <p className="text-sm font-semibold">Try Comment2DM free</p>
          <p className="mt-1 text-sm text-slate-600">30 days with Lite. No card needed.</p>
          <button
            type="button"
            className="mt-2 min-h-8 rounded text-sm font-semibold text-brand-700 hover:underline focus-visible:outline-2 focus-visible:outline-brand-600"
            onClick={() => launcherRef.current?.click()}
          >
            Chat with us
          </button>
        </aside>
      )}
    </>
  );
}
