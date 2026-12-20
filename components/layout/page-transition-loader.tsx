
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const TRANSITION_HIDE_DELAY_MS = 0;
const TRANSITION_FALLBACK_MS = 3000;

function LegalIllustration() {
  const lineTransition = {
    duration: 1.4,
    ease: "easeInOut" as const,
  };

  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <g
        stroke="#B69A62"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Balança da justiça */}
        <g opacity="0.24">
          <motion.path
            d="M300 75V225 M260 225H340 M275 237H325 M300 75L285 92H315L300 75Z M245 112H355 M300 92V112"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={lineTransition}
          />

          {/* Prato esquerdo */}
          <motion.path
            d="M245 112L210 178 M245 112L280 178 M195 178H295 M195 178C200 202 290 202 295 178"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...lineTransition, delay: 0.2 }}
          />

          {/* Prato direito */}
          <motion.path
            d="M355 112L320 178 M355 112L390 178 M305 178H405 M305 178C310 202 400 202 405 178"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...lineTransition, delay: 0.35 }}
          />
        </g>

        {/* Colunas arquitectónicas */}
        <g opacity="0.15">
          <motion.path
            d="M75 105H145 M80 115H140 M85 115V265 M100 115V265 M120 115V265 M135 115V265 M75 265H145 M70 275H150"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...lineTransition, delay: 0.45 }}
          />

          <motion.path
            d="M455 105H525 M460 115H520 M465 115V265 M480 115V265 M500 115V265 M515 115V265 M455 265H525 M450 275H530"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...lineTransition, delay: 0.55 }}
          />
        </g>

        {/* Linhas decorativas */}
        <g opacity="0.18">
          <motion.path
            d="M30 45H145 M455 45H570 M30 315H145 M455 315H570"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />
        </g>
      </g>
    </svg>
  );
}

export function PageTransitionLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detectar navegação através de links internos
  useEffect(() => {
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");

      if (
        !link ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const url = new URL(link.href, window.location.href);

      if (
        url.origin !== window.location.origin ||
        (url.pathname === window.location.pathname &&
          url.search === window.location.search)
      ) {
        return;
      }

      setIsLoading(true);

      if (fallbackTimer.current) {
        clearTimeout(fallbackTimer.current);
      }

      fallbackTimer.current = setTimeout(() => {
        setIsLoading(false);
      }, TRANSITION_FALLBACK_MS);
    };

    document.addEventListener("click", handleNavigation, true);

    return () => {
      document.removeEventListener("click", handleNavigation, true);

      if (fallbackTimer.current) {
        clearTimeout(fallbackTimer.current);
      }
    };
  }, []);

  // Esconder o loader depois da navegação
  useEffect(() => {
    if (fallbackTimer.current) {
      clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }

    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }

    hideTimer.current = setTimeout(() => {
      setIsLoading(false);
    }, TRANSITION_HIDE_DELAY_MS);

    return () => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#FAFAF8]"
          role="status"
          aria-live="polite"
          aria-label="A preparar a página"
        >
          {/* Ilustração jurídica de fundo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="relative h-[360px] w-full max-w-[600px]">
              <LegalIllustration />
            </div>
          </motion.div>

          {/* Conteúdo central */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{
              duration: 0.4,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Spinner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                type: "spring",
                stiffness: 130,
                damping: 15,
              }}
              className="relative flex h-[68px] w-[68px] items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border border-[#B69A62]/20" />

              <motion.div
                className="absolute inset-0 rounded-full border-[2px] border-transparent border-t-[#B69A62] border-r-[#B69A62]/30"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1.2,
                  ease: "linear",
                  repeat: Infinity,
                }}
              />

              <motion.div
                className="h-[7px] w-[7px] rounded-full bg-[#172B46]"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Nome do escritório */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-8 text-center"
            >
              <h2 className="font-serif text-2xl tracking-[0.18em] text-[#172B46]">
                NHAMPULE
              </h2>

              <div className="mt-2 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#B69A62]/70" />

                <span className="text-[9px] font-medium tracking-wide text-[#B69A62]">
                  ADVOCACIA
                </span>

                <span className="h-px w-8 bg-[#B69A62]/70" />
              </div>
            </motion.div>

            {/* Mensagem */}
            {/* <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-6 text-xs tracking-[0.08em] text-[#172B46]/50"
            >
              A preparar a página...
            </motion.p> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
