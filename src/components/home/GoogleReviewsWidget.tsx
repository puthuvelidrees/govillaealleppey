import { useEffect } from "react";

const SCRIPT_SRC = "https://elfsightcdn.com/platform.js";

export default function GoogleReviewsWidget() {
  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto rounded-2xl bg-white p-4 md:p-8 shadow-lg min-h-[300px]">
      <div className="elfsight-app-faa904f2-2959-40cf-badd-8d0ac63543f4" data-elfsight-app-lazy />
    </div>
  );
}
