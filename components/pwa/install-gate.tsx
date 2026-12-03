"use client";

import { Download, Monitor, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

function isStandaloneMode() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isMobileDevice() {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const small = window.matchMedia("(max-width: 1024px)").matches;
  return mobileUa || (small && "ontouchstart" in window);
}

export function InstallGate({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const [ready, setReady] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const update = () => {
      setStandalone(isStandaloneMode());
      setMobile(isMobileDevice());
      setReady(true);
    };
    update();
    const mq = window.matchMedia("(display-mode: standalone)");
    mq.addEventListener?.("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener?.("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!ready) return <>{children}</>;
  if (!mobile || standalone) return <>{children}</>;

  return (
    <main className="min-h-dvh bg-background text-foreground flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-soft text-center">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Download className="size-7" />
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          {t("Install StudyAI to continue", "??????????? ?? StudyAI ??? ?? ??????????")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "On mobile, StudyAI is available as an installed app. Install it to open the website.",
            "??? ??????, ?? StudyAI ????? ????????? ?? ????????????? ????????. ??????????? ?? ??? ?? ???????? ??? ????????."
          )}
        </p>

        <div className="mt-5 space-y-3 text-left">
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><Smartphone className="size-4 text-primary" /> iPhone / iPad (Safari)</p>
            <ol className="mt-2 list-decimal pl-5 text-sm text-muted-foreground space-y-1">
              <li>{t("Tap the Share button.", "???? ?? ?????? Share.")}</li>
              <li>{t("Select ?Add to Home Screen?.", "??????? ?Add to Home Screen?.")}</li>
              <li>{t("Open StudyAI from your Home Screen.", "?????? ?? StudyAI ??? ??? ?????? ?????.")}</li>
            </ol>
          </div>
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><Smartphone className="size-4 text-primary" /> Android (Chrome)</p>
            <ol className="mt-2 list-decimal pl-5 text-sm text-muted-foreground space-y-1">
              <li>{t("Open browser menu (?).", "?????? ?? ????? ??? browser (?).")}</li>
              <li>{t("Tap ?Install app? or ?Add to Home screen?.", "???? ?Install app? ? ?Add to Home screen?.")}</li>
              <li>{t("Open the installed app.", "?????? ??? ????????????? ????????.")}</li>
            </ol>
          </div>
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><Monitor className="size-4 text-primary" /> {t("Desktop", "???????????")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("Desktop access is allowed normally.", "? ???????? ??? ?????????? ??????????? ????????.")}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
