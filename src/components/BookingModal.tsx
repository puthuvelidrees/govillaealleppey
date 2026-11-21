import { lazy, Suspense, useState, type ComponentProps } from "react";

// The booking dialog (calendar, payment, backend client) is split into its own
// chunk so it doesn't delay the first paint. A click on the trigger before the
// chunk arrives is remembered, and the dialog opens as soon as it loads.
const load = () => import("./BookingModalImpl");
const Impl = lazy(() => load().then((m) => ({ default: m.BookingModal })));

if (typeof window !== "undefined") {
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  (idle ?? ((cb: () => void) => setTimeout(cb, 1500)))(() => void load());
}

type Props = Omit<ComponentProps<typeof import("./BookingModalImpl").BookingModal>, "initialOpen">;

export function BookingModal(props: Props) {
  const [pending, setPending] = useState(false);
  return (
    <Suspense
      fallback={
        <span className="contents" onClickCapture={(e) => { e.preventDefault(); setPending(true); }}>
          {props.trigger ?? null}
        </span>
      }
    >
      <Impl {...props} initialOpen={pending} />
    </Suspense>
  );
}
