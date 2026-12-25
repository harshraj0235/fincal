"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowUp, ArrowDown, Home } from "lucide-react";

/**
 * Floating navigation controls — site-wide via root layout.
 * Back button (history, fallback home), scroll up/down arrows, home shortcut.
 * C2 Premium Fintech palette: white cards, blue accents.
 */
export default function NavControls() {
  const router = useRouter();
  const pathname = usePathname();
  const [showUp, setShowUp] = useState(false);
  const [showDown, setShowDown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShowUp(y > 400);
      setShowDown(max - y > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 shadow-lg shadow-blue-900/10 transition hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-95";

  return (
    <>
      {/* Back button — bottom-left, hidden on home */}
      {pathname !== "/" && (
        <button
          type="button"
          onClick={goBack}
          aria-label="Go back"
          title="Back"
          className={`${btn} fixed bottom-20 left-4 z-50 sm:bottom-6`}
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}

      {/* Scroll arrows + home — bottom-right stack, above mobile bottom nav */}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 sm:bottom-6">
        {showUp && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            title="Top"
            className={btn}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
        {showDown && (
          <button
            type="button"
            onClick={() =>
              window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })
            }
            aria-label="Scroll down"
            title="Scroll down"
            className={btn}
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        )}
        {pathname !== "/" && (
          <button
            type="button"
            onClick={() => router.push("/")}
            aria-label="Go to homepage"
            title="Home"
            className={btn}
          >
            <Home className="h-5 w-5" />
          </button>
        )}
      </div>
    </>
  );
}
