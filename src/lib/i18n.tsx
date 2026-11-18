import { createContext, useContext, useEffect, useState, ReactNode } from "react";

import { BUSINESS_INFO } from "@/lib/businessInfo";

export type Lang = "en" | "hi";

const dict = {
  en: {
    "nav.home": "Home", "nav.packages": "Packages", "nav.gallery": "Gallery", "nav.about": "About",
    "nav.blog": "Blog", "nav.contact": "Contact", "nav.routes": "Routes", "nav.experiences": "Experiences",
    "nav.food": "Food", "nav.pricing": "Pricing", "nav.reviews": "Reviews", "nav.location": "Location",
    "nav.bookRide": "Book Your Ride", "nav.bookNow": "Book Now",
    "bar.package": "Package", "bar.selectPackage": "Select package", "bar.date": "Check-in Date",
    "bar.selectDate": "Select date", "bar.guests": "Number of Guests", "bar.selectGuests": "Select guests",
    "bar.guestsUnit": "Guests", "bar.check": "Check Availability",
    "hero.eyebrow": "Unique Experiences",
    "hero.h1a": "Explore Hidden Canals: The Best ", "hero.h1b": "Alleppey Shikara Ride",
    "hero.p1": "Large houseboats and tall fixed-roof boats are blocked by low village bridges — so their cruises stay on the wide, busy main waterways. Our foldable-roof Shikara ducks under those bridges into narrow canals and quiet villages houseboats can't reach.",
    "hero.p2": "Don't leave Alleppey having only seen the crowded main lake — the real Kuttanadu is waiting behind the bridges.",
    "hero.book": "Book Your Journey", "hero.view": "View Packages",
    "hero.slots": "Sunrise (6:00 AM) & Golden Sunset (4:30 PM) slots fill up fast — click here to check today's live slot availability →",
    "hero.reviews": `${BUSINESS_INFO.stats.googleReviewCount}+ Google Reviews`, "hero.guests": "Happy Guests", "hero.years": "Years",
    "hero.exp": "Experience", "hero.private": "100% Private", "hero.perBoat": "Charged Per Boat, Never Per Person",
    "sticky.starting": "Starting", "sticky.book": "WhatsApp Instant Book",
  },
  hi: {
    "nav.home": "होम", "nav.packages": "पैकेज", "nav.gallery": "गैलरी", "nav.about": "हमारे बारे में",
    "nav.blog": "ब्लॉग", "nav.contact": "संपर्क", "nav.routes": "रूट", "nav.experiences": "अनुभव",
    "nav.food": "भोजन", "nav.pricing": "कीमत", "nav.reviews": "समीक्षाएँ", "nav.location": "लोकेशन",
    "nav.bookRide": "अपनी सवारी बुक करें", "nav.bookNow": "अभी बुक करें",
    "bar.package": "पैकेज", "bar.selectPackage": "पैकेज चुनें", "bar.date": "यात्रा की तारीख",
    "bar.selectDate": "तारीख चुनें", "bar.guests": "मेहमानों की संख्या", "bar.selectGuests": "मेहमान चुनें",
    "bar.guestsUnit": "मेहमान", "bar.check": "उपलब्धता जाँचें",
    "hero.eyebrow": "अनोखे अनुभव",
    "hero.h1a": "छुपी नहरों की सैर: सबसे बेहतरीन ", "hero.h1b": "अलेप्पी शिकारा राइड",
    "hero.p1": "बड़ी हाउसबोट और ऊँची छत वाली नावें गाँव के नीचे पुलों से नहीं गुज़र सकतीं — इसलिए वे चौड़े, भीड़-भाड़ वाले मुख्य जलमार्गों पर ही रहती हैं। हमारी फोल्ड होने वाली छत वाली शिकारा उन पुलों के नीचे से संकरी नहरों और शांत गाँवों तक जाती है, जहाँ हाउसबोट नहीं पहुँच सकतीं।",
    "hero.p2": "अलेप्पी से सिर्फ़ भीड़ भरी मुख्य झील देखकर मत लौटिए — असली कुट्टनाड पुलों के उस पार आपका इंतज़ार कर रहा है।",
    "hero.book": "अपनी यात्रा बुक करें", "hero.view": "पैकेज देखें",
    "hero.slots": "सूर्योदय (सुबह 6:00) और सूर्यास्त (शाम 4:30) के स्लॉट जल्दी भर जाते हैं — आज की लाइव उपलब्धता देखने के लिए यहाँ क्लिक करें →",
    "hero.reviews": `${BUSINESS_INFO.stats.googleReviewCount}+ गूगल समीक्षाएँ`, "hero.guests": "खुश मेहमान", "hero.years": "साल",
    "hero.exp": "अनुभव", "hero.private": "100% प्राइवेट", "hero.perBoat": "कीमत प्रति नाव, प्रति व्यक्ति नहीं",
    "sticky.starting": "शुरुआत", "sticky.book": "WhatsApp पर बुक करें",
  },
} as const;

export type TKey = keyof typeof dict.en;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict.en[k],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() =>
    typeof window !== "undefined" && localStorage.getItem("gv-lang") === "hi" ? "hi" : "en"
  );
  useEffect(() => {
    localStorage.setItem("gv-lang", lang);
    document.documentElement.lang = lang;
    if (lang === "hi") enableAutoTranslate();
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}

/** Google's page translator mutates text nodes React owns; tolerate that instead of crashing. */
function patchDomForTranslator() {
  const w = window as unknown as { __gvPatched?: boolean };
  if (w.__gvPatched) return;
  w.__gvPatched = true;
  const rc = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return rc.call(this, child) as T;
  };
  const ib = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return ib.call(this, node, null) as T;
    return ib.call(this, node, ref) as T;
  };
}

/** Preferred Hindi booking terms; fixes awkward machine-translation choices. */
export const HINDI_FIXES: [RegExp, string][] = [
  [/पैकेट/g, "पैकेज"],
  [/बंदरगाह/g, "डॉक"],
  [/अतिथियों/g, "मेहमान"],
  [/अतिथि/g, "मेहमान"],
  [/^बंद करना$/g, "बंद करें"],
  [/यूपीआई आईडी की प्रतिलिपि बनाएं/g, "UPI ID कॉपी करें"],
  [/यूपीआई लेनदेन आईडी/g, "UPI ट्रांज़ैक्शन ID"],
  [/यूपीआई आईडी/g, "UPI ID"],
  [/यूपीआई/g, "UPI"],
  [/यूटीआर/g, "UTR"],
  [/क्यूआर कोड/g, "QR कोड"],
  [/व्हाट्सएप/g, "WhatsApp"],
];

export function fixHindi(text: string): string {
  let out = text;
  for (const [re, rep] of HINDI_FIXES) out = out.replace(re, rep);
  return out;
}

function startHindiFixer() {
  const fixNode = (n: Node) => {
    if (n.nodeType === Node.TEXT_NODE) {
      const t = n.nodeValue ?? "";
      const f = fixHindi(t.trim()) === t.trim() ? t : t.replace(t.trim(), fixHindi(t.trim()));
      if (f !== t) n.nodeValue = f;
    } else n.childNodes.forEach(fixNode);
  };
  new MutationObserver((ms) => ms.forEach((m) => {
    if (m.type === "characterData") fixNode(m.target);
    m.addedNodes.forEach(fixNode);
  })).observe(document.body, { subtree: true, childList: true, characterData: true });
  fixNode(document.body);
}

/** Translates every remaining English text on all pages into Hindi. */
function enableAutoTranslate() {
  patchDomForTranslator();
  if (document.getElementById("gv-gt-script")) return;
  startHindiFixer();
  const host = document.createElement("div");
  host.id = "google_translate_element";
  host.style.display = "none";
  document.body.appendChild(host);
  (window as unknown as Record<string, unknown>).gvTranslateInit = () => {
    const g = (window as unknown as { google: any }).google;
    new g.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "hi", autoDisplay: false }, "google_translate_element");
  };
  const sc = document.createElement("script");
  sc.id = "gv-gt-script";
  sc.src = "https://translate.google.com/translate_a/element.js?cb=gvTranslateInit";
  document.body.appendChild(sc);
}

function setTranslateCookie(l: Lang) {
  const v = l === "hi" ? "/en/hi" : "";
  const exp = l === "hi" ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie = `googtrans=${v}; path=/${exp}`;
  document.cookie = `googtrans=${v}; path=/; domain=${location.hostname}${exp}`;
}

export const useLang = () => useContext(Ctx);

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-full border border-gold/50 bg-background/90 p-0.5 text-xs font-semibold ${className}`} translate="no" role="group" aria-label="Language">
      {(["en", "hi"] as const).map((l) => (
        <button
          key={l}
          translate="no"
          type="button"
          onClick={() => {
            if (l === lang) return;
            setLang(l);
            setTranslateCookie(l);
            localStorage.setItem("gv-lang", l);
            window.location.reload();
          }}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 rounded-full transition-colors ${lang === l ? "bg-gold text-jet-black" : "text-foreground/70 hover:text-foreground"}`}
        >
          {l === "en" ? "EN" : "हिंदी"}
        </button>
      ))}
    </div>
  );
}
