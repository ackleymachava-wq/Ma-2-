
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const COOKIE_NOTICE_KEY = "nhampule_cookie_notice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const acknowledged = localStorage.getItem(COOKIE_NOTICE_KEY);

    if (!acknowledged) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
  }, []);

  const dismissNotice = () => {
    localStorage.setItem(COOKIE_NOTICE_KEY, "acknowledged");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-5 left-4 right-4 z-[95] mx-auto max-w-3xl"
          aria-label="Aviso sobre cookies"
        >
          <div className="rounded-xl border border-[#172B46]/10 bg-white p-5 shadow-[0_12px_45px_rgba(23,43,70,0.12)] sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B69A62]/10">
                <ShieldCheck className="h-5 w-5 text-[#B69A62]" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-lg text-[#172B46]">
                  A sua privacidade é importante
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#172B46]/65">
                  Este website utiliza cookies de funcionamento e preferências.
                  Ligações externas podem usar cookies próprios. Pode aceitar ou recusar a utilização de cookies não essenciais.
                  Consulte a nossa{" "}
                  <Link href="/politica-de-cookies" onClick={dismissNotice} className="font-medium text-[#A4864F] underline underline-offset-4">Política de Cookies</Link>.
                </p>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={dismissNotice}
                    className="rounded-md border border-[#172B46] px-5 py-2.5 text-sm font-medium text-[#172B46] transition-colors hover:bg-[#172B46]/5"
                  >
                    Recusar
                  </button>
                  <button
                    onClick={dismissNotice}
                    className="rounded-md bg-[#172B46] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#263E5C]"
                  >
                    Aceitar
                  </button>
                </div>
              </div>

              <button
                onClick={dismissNotice}
                aria-label="Fechar aviso"
                className="rounded-md p-1 text-[#172B46]/40 transition-colors hover:bg-[#172B46]/5 hover:text-[#172B46]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
