import { lazy, Suspense, useEffect, useRef, useState, type ComponentProps } from "react";

// The booking dialog (calendar, payment, backend client) is split into its own
// chunk so it doesn't delay the first paint. A click on the trigger before the
// chunk arrives is remembered and replayed once the real dialog is ready.
const load = () => import("./BookingModalImpl");
const Impl = lazy(() => load().then((m) => ({ default: m.BookingModal })));

if (typeof window !== "undefined") {
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  (idle ?? ((cb: () => void) => setTimeout(cb, 1500)))(() => void load());
}

type Props = ComponentProps<typeof import("./BookingModalImpl").BookingModal>;

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

export function BookingModal(props: Props) {
  const wrap = useRef<HTMLSpanElement>(null);
  const [pending, setPending] = useState(false);
  const replay = () => {
    if (!pending) return;
    setPending(false);
    requestAnimationFrame(() => wrap.current?.querySelector<HTMLElement>("button, [role=button], a")?.click());
  };
  return (
    <span ref={wrap} className="contents">
      <Suspense
        fallback={
          <span className="contents" onClickCapture={(e) => { e.preventDefault(); setPending(true); }}>
            {props.trigger ?? null}
          </span>
        }
      >
        <Impl {...props} />
        <Ready onReady={replay} />
      </Suspense>
    </span>
  );
}
