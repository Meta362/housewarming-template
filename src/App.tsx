import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type React from "react";
import {
  MapPin,
  Sparkles,
  ChevronDown,
  Navigation,
  Gift,
  CheckCircle2,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ZoomIn,
  X,
  MessageSquareHeart,
  Send,
  Home,
  CalendarClock,
  RotateCcw,
  Users,
  Images,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Car,
  Shirt,
  ShieldCheck,
  KeyRound,
} from "lucide-react";
import { INVITATION_CONFIG } from "./config/invitation";
import type { ArrivalGuideItem, WishItem } from "./config/invitation";
import { ambientMusic } from "./utils/ambientMusic";
import {
  HouseBlessingIcon,
  HousewarmingCrestSvg,
  KhmerCartouchePlaque,
  KhqrDemoGraphic,
} from "./components/HousewarmingIcons";
import { VillaDoorTransition } from "./components/VillaDoorTransition";

interface ShowerParticle {
  id: number;
  emoji: string;
  left: string;
  animDuration: string;
  delay: string;
  fontSize: string;
}

interface DemoRsvpState {
  attending: boolean;
  guestCount: number;
  submittedAt: string;
}

const STORAGE_RSVP_KEY = "hw_demo_rsvp";
const STORAGE_WISHES_KEY = "hw_demo_wishes";
const STORAGE_BLESSINGS_KEY = "hw_demo_blessings";

const PARTICLES = [
  { id: 1, type: "petal", left: "10%", delay: "0s", duration: "13s", size: 12, rot: "300deg", maxOpacity: 0.42, endX: "28px" },
  { id: 2, type: "sparkle", left: "26%", delay: "3.2s", duration: "10.5s", size: 9, rot: "180deg", maxOpacity: 0.55, endX: "-20px" },
  { id: 3, type: "petal", left: "44%", delay: "1.6s", duration: "14s", size: 13, rot: "360deg", maxOpacity: 0.38, endX: "32px" },
  { id: 4, type: "sparkle", left: "62%", delay: "4.4s", duration: "11s", size: 10, rot: "220deg", maxOpacity: 0.55, endX: "-24px" },
  { id: 5, type: "petal", left: "78%", delay: "0.8s", duration: "13.5s", size: 12, rot: "320deg", maxOpacity: 0.4, endX: "22px" },
  { id: 6, type: "sparkle", left: "89%", delay: "2.6s", duration: "10s", size: 9, rot: "160deg", maxOpacity: 0.5, endX: "-18px" },
];

type QuickNavSectionId =
  | "invitation-prose-section"
  | "gallery-section"
  | "map-section"
  | "rsvp-section"
  | "guestbook-section";

const QUICK_NAV_ITEMS: { id: QuickNavSectionId; labelKh: string }[] = [
  { id: "invitation-prose-section", labelKh: "កម្មវិធី" },
  { id: "gallery-section", labelKh: "ទស្សនាផ្ទះ" },
  { id: "map-section", labelKh: "ទីតាំង" },
  { id: "rsvp-section", labelKh: "RSVP" },
  { id: "guestbook-section", labelKh: "ជូនពរ" },
];

function renderQuickNavIcon(id: QuickNavSectionId) {
  switch (id) {
    case "invitation-prose-section":
      return <CalendarClock size={15} />;
    case "gallery-section":
      return <Images size={15} />;
    case "map-section":
      return <MapPin size={15} />;
    case "rsvp-section":
      return <CheckCircle2 size={15} />;
    case "guestbook-section":
      return <MessageSquareHeart size={15} />;
  }
}

function formatIcsUtc(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function downloadHousewarmingIcs() {
  const dtStart = formatIcsUtc(INVITATION_CONFIG.eventDateIso);
  const dtEnd = formatIcsUtc(INVITATION_CONFIG.eventEndIso);
  const dtStamp = formatIcsUtc(new Date().toISOString());
  const summary = `${INVITATION_CONFIG.titleKh} - ${INVITATION_CONFIG.hostMaleKh} & ${INVITATION_CONFIG.hostFemaleKh}`;
  const location = `${INVITATION_CONFIG.venue.name}, ${INVITATION_CONFIG.venue.addressKh}`;
  const description = `${INVITATION_CONFIG.eventDateKh} (${INVITATION_CONFIG.eventTimeKh})\\n${INVITATION_CONFIG.venue.mapOpenUrl}`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//HousewarmingInvitation//KM//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:housewarming-${dtStart}@invitation.local`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "housewarming-invitation.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderArrivalIcon(icon: ArrivalGuideItem["icon"]) {
  if (icon === "parking") return <Car size={16} className="text-gold-dark mb-1" />;
  if (icon === "dress") return <Shirt size={16} className="text-gold-dark mb-1" />;
  return <ShieldCheck size={16} className="text-gold-dark mb-1" />;
}

function FloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30 max-w-[480px] mx-auto">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="romantic-particle"
          style={
            {
              left: p.left,
              "--delay": p.delay,
              "--duration": p.duration,
              "--rot": p.rot,
              "--maxOpacity": p.maxOpacity,
              "--endX": p.endX,
            } as React.CSSProperties
          }
        >
          {p.type === "petal" ? (
            <svg width={p.size} height={p.size * 1.3} viewBox="0 0 20 26" fill="none">
              <path
                d="M10 0 C16 6, 20 14, 18 20 C16 26, 4 26, 2 20 C0 14, 4 6, 10 0 Z"
                fill="#FFFDF5"
                stroke="#C9A34A"
                strokeWidth="0.9"
                opacity="0.85"
              />
            </svg>
          ) : (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#F3D88E" opacity="0.9">
              <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

function Countdown() {
  const target = useMemo(() => new Date(INVITATION_CONFIG.eventDateIso).getTime(), []);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const distance = Math.max(0, target - now);
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance / 3600000) % 24),
    Math.floor((distance / 60000) % 60),
    Math.floor((distance / 1000) % 60),
  ];

  return (
    <div className="countdown-white-grid">
      {values.map((n, i) => (
        <div className="countdown-white-box" key={i}>
          <strong>{String(n).padStart(2, "0")}</strong>
          <span className="font-dangrek">{["ថ្ងៃ", "ម៉ោង", "នាទី", "វិនាទី"][i]}</span>
        </div>
      ))}
    </div>
  );
}

function CoverContent({
  guestName,
  onOpen,
  isOpening,
}: {
  guestName: string;
  onOpen: () => void;
  isOpening: boolean;
}) {
  return (
    <div className={`screen-cover ${isOpening ? "cover-fading-out" : ""}`}>
      <div className="screen-cover-bg" />

      <div className="screen-cover-inner">
        {/* Top Sky Zone: Clean Floating Title */}
        <div className="relative z-10 w-full anim-title-in px-4 pt-7 sm:pt-9">
          <h1 className="cover-sky-title text-[28px] sm:text-[34px] font-bold font-moul leading-snug">
            {INVITATION_CONFIG.titleKh}
          </h1>
          <p className="font-dancing cover-sky-subtitle text-[20px] sm:text-[24px] font-bold tracking-wide mt-1">
            {INVITATION_CONFIG.titleEn}
          </p>
        </div>

        {/* Middle Hero Zone: Unobstructed Villa Exterior */}
        <div className="flex-1 w-full pointer-events-none" aria-hidden="true" />

        {/* Lower Pathway Zone: Honor Text, Guest Cartouche & Play Button */}
        <div className="relative z-10 w-full flex flex-col items-center pb-3 sm:pb-4">
          <span className="cover-honor-label anim-plaque-in">សូមគោរពអញ្ជើញ</span>

          <KhmerCartouchePlaque guestName={guestName} />

          <div className="mt-2.5 flex flex-col items-center gap-1.5 anim-button-in">
            <span className="cover-open-label font-moulpali">បើកសំបុត្រ</span>
            <button
              type="button"
              onClick={onOpen}
              disabled={isOpening}
              className="cover-play-btn group"
              aria-label="បើកសំបុត្រអញ្ជើញ"
              title="ចុចដើម្បីបើកសំបុត្រ"
            >
              <span className="cover-play-pulse" aria-hidden="true" />
              <Play
                size={20}
                className="text-emerald-900 fill-emerald-900 translate-x-[1.5px] transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function readInitialWishes(): WishItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_WISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WishItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return INVITATION_CONFIG.initialWishes;
}

function readInitialRsvp(): DemoRsvpState | null {
  try {
    const raw = localStorage.getItem(STORAGE_RSVP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoRsvpState;
      if (typeof parsed?.attending === "boolean") return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function readInitialBlessings(): number {
  try {
    const raw = localStorage.getItem(STORAGE_BLESSINGS_KEY);
    if (raw) {
      const n = Number(raw);
      if (Number.isFinite(n) && n >= 0) return n;
    }
  } catch {
    // ignore storage errors
  }
  return 28;
}

function App() {
  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const paramGuest = params.get("guest") || params.get("name");
    return paramGuest?.trim() || INVITATION_CONFIG.defaultGuestName;
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealingInside, setIsRevealingInside] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [showKhqrModal, setShowKhqrModal] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<QuickNavSectionId>("invitation-prose-section");
  const touchStartXRef = useRef<number | null>(null);
  const autoScrollTimerRef = useRef<number | null>(null);

  // Demo RSVP state (localStorage backed)
  const [rsvpState, setRsvpState] = useState<DemoRsvpState | null>(() => readInitialRsvp());
  const [guestCount, setGuestCount] = useState<number>(() => readInitialRsvp()?.guestCount ?? 2);

  // Demo Blessing Shower state (localStorage backed)
  const [blessingCount, setBlessingCount] = useState<number>(() => readInitialBlessings());
  const [showPopScore, setShowPopScore] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const [showerParticles, setShowerParticles] = useState<ShowerParticle[]>([]);

  // Demo Guestbook state (localStorage backed)
  const [wishes, setWishes] = useState<WishItem[]>(() => readInitialWishes());
  const [wishName, setWishName] = useState(() =>
    guestName !== INVITATION_CONFIG.defaultGuestName ? guestName : ""
  );
  const [wishMessage, setWishMessage] = useState("");
  const [selectedCharm, setSelectedCharm] = useState(
    INVITATION_CONFIG.blessingCharms[0]?.labelKh ?? "🏡 ត្រជាក់ត្រជំ"
  );
  const [wishResult, setWishResult] = useState("");

  // Auto-scroll Elevator state
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [showElevator, setShowElevator] = useState(false);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
      if (autoScrollTimerRef.current !== null) window.clearTimeout(autoScrollTimerRef.current);
    };
  }, []);

  const triggerBlessingShower = useCallback(() => {
    setBlessingCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(STORAGE_BLESSINGS_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });

    setShowPopScore(true);
    setPopKey((prev) => prev + 1);
    window.setTimeout(() => setShowPopScore(false), 900);

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate([25, 40, 25]);
      } catch {
        // ignore
      }
    }

    const EMOJIS = ["🏡", "🌸", "✨", "🌿", "🎉", "💛", "🕯️", "🪷"];
    const batch: ShowerParticle[] = Array.from({ length: 24 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      left: `${Math.random() * 92}%`,
      animDuration: `${(2.0 + Math.random() * 1.6).toFixed(2)}s`,
      delay: `${(Math.random() * 0.4).toFixed(2)}s`,
      fontSize: `${16 + Math.floor(Math.random() * 13)}px`,
    }));

    setShowerParticles((prev) => [...prev.slice(-28), ...batch]);
    window.setTimeout(() => {
      setShowerParticles((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 3800);
  }, []);

  function toggleMusic() {
    if (isPlayingMusic) {
      ambientMusic.stop();
      setIsPlayingMusic(false);
    } else {
      const started = ambientMusic.start();
      setIsPlayingMusic(started);
    }
  }

  // Smooth scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal-card, .romantic-text");
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("revealed");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [isOpen, isRevealingInside]);

  // Track active section for Sticky Quick-Nav Bar
  useEffect(() => {
    if (!isOpen) return;
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as QuickNavSectionId);
          }
        });
      },
      { threshold: 0.22, rootMargin: "-90px 0px -45% 0px" }
    );

    QUICK_NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, [isOpen]);

  const scrollToSection = useCallback((sectionId: QuickNavSectionId) => {
    setIsAutoScrolling(false);
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const stepGalleryPhoto = useCallback((delta: number) => {
    const total = INVITATION_CONFIG.gallery.length;
    setActivePhotoIdx((prev) => (prev + delta + total) % total);
  }, []);

  const stepLightboxPhoto = useCallback((delta: number) => {
    const total = INVITATION_CONFIG.gallery.length;
    setLightboxIdx((prev) => (prev === null ? null : (prev + delta + total) % total));
  }, []);

  const handleTourTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  }, []);

  const handleTourTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartXRef.current === null) return;
      const endX = e.changedTouches[0]?.clientX;
      if (typeof endX === "number") {
        const diff = touchStartXRef.current - endX;
        if (Math.abs(diff) > 40) {
          stepGalleryPhoto(diff > 0 ? 1 : -1);
        }
      }
      touchStartXRef.current = null;
    },
    [stepGalleryPhoto]
  );

  // Elevator Auto-Scroll engine
  useEffect(() => {
    if (!isAutoScrolling) return;

    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let targetY = window.scrollY || window.pageYOffset;
    const pixelsPerSecond = 70;

    function step(timestamp: number) {
      if (lastTimestamp !== null) {
        const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.035);
        targetY += deltaSeconds * pixelsPerSecond;
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (targetY >= maxScroll - 6) {
          setIsAutoScrolling(false);
          return;
        }
      }
      lastTimestamp = timestamp;
      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isAutoScrolling]);

  useEffect(() => {
    function onUserTouchOrScroll(e: Event) {
      if ((e.target as HTMLElement)?.closest?.(".elevator-floating-bar")) return;
      setIsAutoScrolling(false);
    }

    function onScrollCheck() {
      setShowElevator(window.scrollY > 240);
    }

    window.addEventListener("touchstart", onUserTouchOrScroll, { passive: true });
    window.addEventListener("pointerdown", onUserTouchOrScroll, { passive: true });
    window.addEventListener("wheel", onUserTouchOrScroll, { passive: true });
    window.addEventListener("scroll", onScrollCheck, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onUserTouchOrScroll);
      window.removeEventListener("pointerdown", onUserTouchOrScroll);
      window.removeEventListener("wheel", onUserTouchOrScroll);
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, []);

  function handleOpenInvitation() {
    if (!isPlayingMusic) {
      const started = ambientMusic.start();
      setIsPlayingMusic(started);
    }

    setIsOpening(true);
    setIsRevealingInside(false);
  }

  const handleEnteringInterior = useCallback(() => {
    setIsRevealingInside(true);
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setIsOpen(true);
    setIsOpening(false);
    setIsRevealingInside(false);

    if (autoScrollTimerRef.current !== null) {
      window.clearTimeout(autoScrollTimerRef.current);
    }
    autoScrollTimerRef.current = window.setTimeout(() => {
      setIsAutoScrolling(true);
      autoScrollTimerRef.current = null;
    }, 1400);
  }, []);

  function submitDemoRsvp(attending: boolean) {
    const next: DemoRsvpState = {
      attending,
      guestCount: attending ? guestCount : 0,
      submittedAt: new Date().toISOString(),
    };
    setRsvpState(next);
    try {
      localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (attending) {
      triggerBlessingShower();
    }
  }

  function resetDemoRsvp() {
    setRsvpState(null);
    try {
      localStorage.removeItem(STORAGE_RSVP_KEY);
    } catch {
      // ignore
    }
  }

  function submitWish(e: React.FormEvent) {
    e.preventDefault();
    const finalName = (wishName || guestName || "ភ្ញៀវកិត្តិយស").trim();
    const finalMsg = wishMessage.trim();
    if (!finalMsg) return;

    const newWish: WishItem = {
      id: `demo-wish-${Date.now()}`,
      name: finalName,
      message: finalMsg,
      createdAt: new Date().toISOString(),
      charm: selectedCharm,
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    setWishMessage("");
    setWishResult("✨ ពាក្យជូនពររបស់លោកអ្នកត្រូវបានកត់ត្រា (Demo Mode)! សូមអរគុណ!");
    try {
      localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    triggerBlessingShower();
  }

  return (
    <div className={`app-viewport-wrapper ${!isOpen ? "h-[100dvh] overflow-hidden" : ""}`}>
      {/* Floating Top Audio & Equalizer Widget */}
      <div className="top-action-bar">
        <button
          type="button"
          onClick={toggleMusic}
          className={`music-pill-widget ${isPlayingMusic ? "playing" : "paused"}`}
          title={isPlayingMusic ? "បិទតន្ត្រី (Mute)" : "ចាក់តន្ត្រី (Play Music)"}
          aria-label="Toggle background music"
        >
          {isPlayingMusic && <div className="music-pulse-aura" />}

          {isPlayingMusic && (
            <div className="floating-notes-container">
              <span className="music-note-particle music-note-1">♪</span>
              <span className="music-note-particle music-note-2">♫</span>
              <span className="music-note-particle music-note-3">♩</span>
            </div>
          )}

          {isPlayingMusic ? (
            <Volume2 size={15} className="text-gold-dark shrink-0" />
          ) : (
            <VolumeX size={15} className="text-emerald-800/70 shrink-0" />
          )}

          <div className="equalizer-bars">
            <span className="equalizer-bar equalizer-bar-1" />
            <span className="equalizer-bar equalizer-bar-2" />
            <span className="equalizer-bar equalizer-bar-3" />
            <span className="equalizer-bar equalizer-bar-4" />
          </div>

          <span className="text-[11px] font-dangrek text-emerald-900 font-semibold ml-0.5">
            {isPlayingMusic ? "ភ្លេង" : "បិទ"}
          </span>
        </button>
      </div>

      <div className={`invitation-screen-card ${!isOpen ? "h-[100dvh] max-h-[100dvh] overflow-hidden" : ""}`}>
        {isOpen && <FloatingParticles />}

        {/* ================= SCREEN 1: COVER & VILLA ENTRANCE TRANSITION ================= */}
        {!isOpen && (
          <section className={`cover-single-view ${isOpening ? "pointer-events-none" : ""}`}>
            <CoverContent
              guestName={guestName}
              onOpen={handleOpenInvitation}
              isOpening={isOpening}
            />
          </section>
        )}

        <VillaDoorTransition
          active={isOpening}
          videoUrl={INVITATION_CONFIG.villaMedia.introVideoUrl}
          exteriorImageUrl={INVITATION_CONFIG.villaMedia.exteriorImageUrl}
          interiorImageUrl={INVITATION_CONFIG.villaMedia.interiorImageUrl}
          crossfadeLeadSeconds={INVITATION_CONFIG.villaMedia.crossfadeLeadSeconds}
          onEnteringInterior={handleEnteringInterior}
          onComplete={handleTransitionComplete}
        />

        {/* ================= SCREEN 2: SAVE THE DATE & COUNTDOWN ================= */}
        <section
          className={`screen-gazebo ${isRevealingInside ? "screen2-enter-active" : ""} ${
            !isOpen && !isRevealingInside ? "hidden" : ""
          }`}
        >
          <div className="screen-gazebo-bg" />

          {/* Top Frosted Ivory Badge */}
          <div className="relative z-10 pt-12 sm:pt-14 w-full flex flex-col items-center px-4">
            <div className="inline-flex flex-col items-center bg-white/85 backdrop-blur-md border border-gold/45 rounded-full px-6 py-2 shadow-sm">
              <h2 className="text-emerald-900 text-sm sm:text-base font-bold font-moulpali tracking-wide">
                សូមរក្សាទុកកាលបរិច្ឆេទ
              </h2>
              <p className="font-dancing text-[#8a6518] text-xs sm:text-sm font-semibold tracking-wider">
                Save the Date
              </p>
            </div>
          </div>

          {/* Open Hero Spacer showcasing Villa Interior Chandelier & Garden */}
          <div className="h-[clamp(100px,22vh,200px)] w-full pointer-events-none shrink-0" aria-hidden="true" />

          {/* Lower Cohesive Frosted-Ivory Card */}
          <div className="relative z-10 w-full flex flex-col items-center px-4 max-w-md mx-auto">
            <div className="w-full bg-white/88 backdrop-blur-md border border-gold/45 rounded-3xl px-5 py-5 shadow-[0_12px_36px_rgba(20,30,24,0.1)] text-center">
              <div className="inline-flex items-center gap-1.5 bg-emerald-900/5 border border-gold/40 rounded-full px-3 py-1 text-[11px] font-dangrek font-bold text-emerald-900 mb-2">
                <KeyRound size={12} className="text-gold-dark shrink-0" />
                <span>{INVITATION_CONFIG.houseBadgeKh}</span>
              </div>

              <p className="text-emerald-900 font-preahvihear text-sm sm:text-base font-bold tracking-wide">
                {INVITATION_CONFIG.hostMaleKh} &amp; {INVITATION_CONFIG.hostFemaleKh}
              </p>

              <p className="text-[#8a6518] font-dangrek text-xs sm:text-sm font-bold tracking-wide mt-1 mb-3">
                {INVITATION_CONFIG.eventDateKh}
              </p>

              <div className="border-t border-gold/25 pt-3">
                <p className="text-[11px] font-dangrek font-bold text-emerald-800/80 tracking-wide flex items-center justify-center gap-1.5 mb-1">
                  <Home size={12} className={`text-gold-dark ${isPlayingMusic ? "music-beat-heart" : ""}`} />
                  <span>រាប់ថយក្រោយដល់ថ្ងៃពិធីឡើងគេហដ្ឋាន</span>
                </p>
                <Countdown />
              </div>

              <p className="text-emerald-800/85 font-dangrek text-xs leading-relaxed mt-3 pt-2.5 border-t border-gold/20">
                {INVITATION_CONFIG.blessingVerseLines[0]}
                <br />
                {INVITATION_CONFIG.blessingVerseLines[1]}
              </p>

              <div className="mt-3 pt-3 border-t border-gold/20 flex items-center justify-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={downloadHousewarmingIcs}
                  className="inline-flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 text-gold-light font-dangrek text-[11px] font-bold px-3.5 py-1.5 rounded-full border border-gold/70 shadow-sm transition-all active:scale-95"
                >
                  <CalendarPlus size={13} className="text-gold" />
                  <span>រក្សាទុកក្នុងប្រតិទិន</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("map-section")}
                  className="inline-flex items-center gap-1.5 bg-[#faf6ee] hover:bg-white text-emerald-900 font-dangrek text-[11px] font-bold px-3.5 py-1.5 rounded-full border border-gold/55 shadow-sm transition-all active:scale-95"
                >
                  <MapPin size={13} className="text-gold-dark" />
                  <span>មើលទីតាំង</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="relative z-10 pt-3 pb-4 flex flex-col items-center text-center">
            <span className="text-xs sm:text-[13px] font-medium font-dangrek text-emerald-800/80 tracking-widest">
              រំកិលចុះអានខ្លឹមសារធៀប
            </span>
            <ChevronDown size={18} className="text-gold-dark animate-bounce mt-0.5" />
          </div>
        </section>

        {/* ================= SCREEN 3: INVITATION DETAILS & INTERACTIVE SECTIONS ================= */}
        <main className="screen-inner-card" id="invitation-details">
          <div className="screen-inner-card-bg" />

          {/* Sticky Architectural Quick-Nav Bar */}
          {isOpen && (
            <nav className="quick-nav-sticky" aria-label="Section quick navigation">
              <div className="quick-nav-track">
                {QUICK_NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`quick-nav-pill ${activeSection === item.id ? "active" : ""}`}
                  >
                    <span className="quick-nav-icon" aria-hidden="true">
                      {renderQuickNavIcon(item.id)}
                    </span>
                    <span className="quick-nav-label">{item.labelKh}</span>
                  </button>
                ))}
              </div>
            </nav>
          )}

          <div className="royal-divider relative z-10 mb-5">
            <Sparkles size={15} className="text-gold-dark" />
          </div>

          {/* 1. Formal Housewarming Invitation Card & Schedule */}
          <div className="invitation-detail-sheet reveal-card relative overflow-hidden" id="invitation-prose-section">
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none select-none">
              <span className="font-dancing text-[140px] text-emerald-800 font-bold tracking-tighter">
                {INVITATION_CONFIG.monogram}
              </span>
            </div>

            <div className="relative z-10 text-center mb-4 romantic-text stagger-1">
              <h3 className="text-xl sm:text-2xl font-bold font-moulpali text-emerald-800 tracking-wide">
                សិរីសួស្តី ពិធីឡើងគេហដ្ឋានថ្មី
              </h3>
              <p className="font-serif text-xs sm:text-sm font-bold tracking-[0.22em] text-emerald-700/80 uppercase mt-1">
                HOUSEWARMING INVITATION
              </p>
            </div>

            {/* Hosts Display */}
            <div className="relative z-10 my-5 py-2 border-y border-gold/35 romantic-text stagger-2">
              <p className="text-[11px] font-dangrek font-bold text-gold-dark tracking-widest mb-1">
                ✦ ម្ចាស់គេហដ្ឋាន ✦
              </p>
              <div className="couple-row !my-0 !py-1">
                <div className="couple-col">
                  <h4 className="khmer-name-text font-preahvihear">{INVITATION_CONFIG.hostMaleKh}</h4>
                  <p className="couple-eng-serif">{INVITATION_CONFIG.hostMaleEn}</p>
                </div>

                <div className="couple-rings-wrap animate-float-gentle px-1">
                  <HouseBlessingIcon className="w-12 h-11 sm:w-14 sm:h-12 text-emerald-800" />
                </div>

                <div className="couple-col">
                  <h4 className="khmer-name-text font-preahvihear">{INVITATION_CONFIG.hostFemaleKh}</h4>
                  <p className="couple-eng-serif">{INVITATION_CONFIG.hostFemaleEn}</p>
                </div>
              </div>
            </div>

            {/* Formal Invitation Honor Prose */}
            <div className="relative z-10 text-center mb-5 px-1 sm:px-2 romantic-text stagger-3">
              <h4 className="text-lg sm:text-xl font-bold font-moulpali text-emerald-800 mb-3 tracking-wide">
                មានកិត្តិយសសូមគោរពអញ្ជើញ
              </h4>
              <p className="font-dangrek text-sm sm:text-base text-emerald-900/95 leading-relaxed sm:leading-loose">
                {INVITATION_CONFIG.formalProseKh}
              </p>
              <div className="mt-3 flex flex-col items-center gap-0.5">
                <p className="font-dangrek text-xs sm:text-sm font-bold text-emerald-800">
                  សូមគោរពអញ្ជើញដោយក្តីគោរព រាប់អានដ៏ជ្រាលជ្រៅ
                </p>
              </div>
            </div>

            {/* Date & Time Summary */}
            <div className="relative z-10 flex flex-col items-center text-center my-5 py-4 border-y border-gold/35 romantic-text stagger-4">
              <div className="inline-flex items-center gap-1.5 bg-emerald-800 text-gold-light px-4 py-1 rounded-full text-xs font-dangrek mb-2 shadow">
                <CalendarClock size={14} className="text-gold" />
                <span>កាលបរិច្ឆេទ និងម៉ោងកម្មវិធី</span>
              </div>
              <p className="font-dangrek text-sm sm:text-base font-bold text-emerald-900">
                {INVITATION_CONFIG.eventDateKh}
              </p>
              <p className="font-dangrek text-sm sm:text-base font-bold text-emerald-800 mt-1">
                {INVITATION_CONFIG.eventTimeKh}
              </p>
            </div>

            {/* Ceremony Program Timeline */}
            <div className="relative z-10 my-5 px-1 romantic-text stagger-5">
              <h4 className="text-base sm:text-lg font-bold font-moulpali text-emerald-800 mb-3 text-center">
                កម្មវិធីឡើងគេហដ្ឋានថ្មី
              </h4>
              <div className="timeline-vertical bg-sage-50/70 border border-gold/35 rounded-2xl p-4 pl-7">
                {INVITATION_CONFIG.schedule.map((item, idx) => (
                  <div className="timeline-item" key={idx}>
                    <span className="timeline-dot" />
                    <p className="text-xs font-dangrek font-bold text-gold-dark">{item.timeKh}</p>
                    <h5 className="text-sm font-moulpali font-bold text-emerald-900 mt-0.5">
                      {item.titleKh}
                    </h5>
                    <p className="text-xs font-dangrek text-emerald-800/85 mt-0.5 leading-relaxed">
                      {item.descKh}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Venue & Phones */}
            <div className="relative z-10 text-center pt-1 pb-1 romantic-text stagger-6">
              <p className="font-dangrek text-base sm:text-lg font-bold text-emerald-900">
                ទីតាំង៖ {INVITATION_CONFIG.venue.name}
              </p>
              <p className="font-dangrek text-xs sm:text-sm text-emerald-800/85 mt-1 max-w-sm mx-auto leading-relaxed">
                {INVITATION_CONFIG.venue.addressKh}
              </p>
              <p className="font-dangrek text-xs sm:text-sm text-emerald-900 mt-2 font-bold flex items-center justify-center gap-1.5 flex-wrap">
                <span>📞 ទំនាក់ទំនង៖</span>
                {INVITATION_CONFIG.venue.phones.map((phone, i) => (
                  <span key={phone} className="inline-flex items-center gap-1.5">
                    {i > 0 && <span>/</span>}
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-emerald-800 hover:text-gold-dark underline font-bold"
                    >
                      {phone}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* 2. Virtual Villa Tour Showcase */}
          <div className="white-gold-card reveal-card relative z-10" id="gallery-section">
            <h3 className="text-gold-gradient text-lg font-bold font-moulpali mb-1 romantic-text stagger-1">
              <Images size={18} className="inline mr-1.5 text-gold-dark" />
              ទស្សនាទិដ្ឋភាពគេហដ្ឋានថ្មី
            </h3>
            <p className="font-dancing text-emerald-800/80 text-sm font-semibold tracking-wider mb-4 romantic-text stagger-2">
              Virtual Villa Tour
            </p>

            {(() => {
              const currentPhoto = INVITATION_CONFIG.gallery[activePhotoIdx] ?? INVITATION_CONFIG.gallery[0];
              const totalPhotos = INVITATION_CONFIG.gallery.length;
              return (
                <div className="romantic-text stagger-3">
                  <div
                    className="villa-tour-stage group"
                    onTouchStart={handleTourTouchStart}
                    onTouchEnd={handleTourTouchEnd}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activePhotoIdx)}
                      className="w-full h-full block focus:outline-none cursor-zoom-in"
                      aria-label={`ពង្រីករូបភាព ${currentPhoto.captionKh}`}
                    >
                      <img
                        src={currentPhoto.src}
                        alt={currentPhoto.captionEn}
                        className="villa-tour-img"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => stepGalleryPhoto(-1)}
                      className="villa-tour-nav-btn left-2.5"
                      aria-label="រូបភាពមុន"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepGalleryPhoto(1)}
                      className="villa-tour-nav-btn right-2.5"
                      aria-label="រូបភាពបន្ទាប់"
                    >
                      <ChevronRight size={18} />
                    </button>

                    <div className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-[#051a14]/85 via-[#051a14]/45 to-transparent flex items-end justify-between gap-2 pointer-events-none">
                      <div className="text-left">
                        <span className="inline-block text-[10px] font-sans font-bold tracking-widest text-gold-light bg-emerald-950/75 border border-gold/45 rounded-full px-2 py-0.5 mb-1">
                          {String(activePhotoIdx + 1).padStart(2, "0")} / {String(totalPhotos).padStart(2, "0")}
                        </span>
                        <p className="font-dangrek text-xs sm:text-sm font-bold text-white leading-snug">
                          {currentPhoto.captionKh}
                        </p>
                        <p className="font-serif text-[10px] tracking-wider text-gold-light/85 uppercase">
                          {currentPhoto.captionEn}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxIdx(activePhotoIdx)}
                        className="pointer-events-auto shrink-0 inline-flex items-center gap-1 bg-white/90 hover:bg-white text-emerald-900 font-dangrek text-[11px] font-bold px-2.5 py-1 rounded-full border border-gold/60 shadow"
                        aria-label="ពង្រីករូបភាព"
                      >
                        <ZoomIn size={12} className="text-gold-dark" />
                        <span>ពង្រីក</span>
                      </button>
                    </div>
                  </div>

                  {/* Room Switcher Tabs */}
                  <div className="villa-tour-tabs" role="tablist" aria-label="ជ្រើសរើសបន្ទប់">
                    {INVITATION_CONFIG.gallery.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        role="tab"
                        aria-selected={activePhotoIdx === idx}
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`villa-tour-tab ${activePhotoIdx === idx ? "active" : ""}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.captionEn}
                          className="w-full h-11 object-cover rounded-lg"
                          loading="lazy"
                        />
                        <span className="font-dangrek text-[10px] font-bold leading-tight line-clamp-1">
                          {photo.shortLabelKh}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* 3. Location, Arrival Guide & Google Maps */}
          <div className="white-gold-card reveal-card relative z-10" id="map-section">
            <h3 className="text-gold-gradient text-lg font-bold font-moulpali mb-2 romantic-text stagger-1">
              <MapPin size={18} className="inline mr-1 text-gold" />
              ទីតាំងគេហដ្ឋានថ្មី
            </h3>
            <p className="text-base font-bold text-emerald-900 mb-0.5 font-dangrek romantic-text stagger-2">
              {INVITATION_CONFIG.venue.name}
            </p>
            <p className="text-xs sm:text-sm text-emerald-800/80 mb-3 font-dangrek romantic-text stagger-3">
              {INVITATION_CONFIG.venue.addressKh}
            </p>

            {/* Guest Arrival Guide */}
            <div className="arrival-guide-grid romantic-text stagger-3">
              {INVITATION_CONFIG.arrivalGuide.map((item) => (
                <div key={item.icon} className="arrival-guide-tile">
                  {renderArrivalIcon(item.icon)}
                  <h4 className="font-moulpali text-[11px] font-bold text-emerald-900 leading-snug">
                    {item.titleKh}
                  </h4>
                  <p className="font-dangrek text-[10px] text-emerald-800/80 leading-snug mt-0.5">
                    {item.descKh}
                  </p>
                </div>
              ))}
            </div>

            <div className="mb-3 romantic-text stagger-4">
              <iframe
                className="w-full h-64 rounded-xl border border-gold"
                src={INVITATION_CONFIG.venue.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Housewarming Location Map"
              />
            </div>

            <div className="romantic-text stagger-5">
              <a
                className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 text-gold-light font-dangrek text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full shadow-lg transition-all active:scale-95 border border-gold hover:scale-105"
                href={INVITATION_CONFIG.venue.mapOpenUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={15} className="text-gold" />
                បើកទីតាំងក្នុង Google Maps
              </a>
            </div>
          </div>

          {/* 4. Interactive RSVP Section */}
          <div className="white-gold-card reveal-card relative z-10" id="rsvp-section">
            <div className="inline-flex items-center gap-1 bg-sage-100 text-emerald-800 border border-sage-300 rounded-full px-3 py-0.5 text-[10px] font-dangrek font-bold mb-2">
              <span>✦ បញ្ជាក់ការចូលរួម ✦</span>
            </div>
            <h3 className="text-gold-gradient text-lg font-bold font-moulpali mb-2 romantic-text stagger-1">
              <CheckCircle2 size={18} className="inline mr-1 text-gold" />
              សូមមេត្តាបញ្ជាក់ការចូលរួម
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800/85 mb-4 leading-relaxed font-dangrek romantic-text stagger-2">
              ដើម្បីជួយសម្រួលដល់ការរៀបចំតុអាហារ និងបដិសណ្ឋារកិច្ចឱ្យបានសមរម្យ
              សូមមេត្តាជ្រើសរើសចម្លើយរបស់លោកអ្នក៖
            </p>

            {rsvpState ? (
              <div className="space-y-3">
                <div className="bg-emerald-50 border border-emerald-400 rounded-xl p-3.5 text-emerald-900 flex flex-col items-center gap-1 text-xs sm:text-sm font-bold font-dangrek">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <span>
                      {rsvpState.attending
                        ? `សូមអរគុណ! យើងខ្ញុំរីករាយដែលលោកអ្នកនឹងចូលរួម (${rsvpState.guestCount} នាក់)។`
                        : "សូមអរគុណដែលបានជូនដំណឹងដល់យើងខ្ញុំ។"}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-700/80 font-normal">
                    (Demo Mode: បានរក្សាទុកក្នុង Browser របស់លោកអ្នក)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={resetDemoRsvp}
                  className="inline-flex items-center gap-1.5 text-xs font-dangrek text-emerald-700 hover:text-emerald-900 underline"
                >
                  <RotateCcw size={13} />
                  <span>សាកល្បងចុច RSVP ម្តងទៀត (Reset Demo)</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3.5 romantic-text stagger-3">
                {/* Guest Count Selector */}
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-xs font-dangrek font-bold text-emerald-900">
                    <Users size={14} className="text-gold-dark" />
                    ចំនួនអ្នកចូលរួម៖
                  </span>
                  <div className="inline-flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestCount(num)}
                        className={`w-8 h-8 rounded-full text-xs font-dangrek font-bold border transition-all ${
                          guestCount === num
                            ? "bg-emerald-800 text-gold-light border-gold shadow"
                            : "bg-white text-emerald-800 border-sage-300 hover:border-gold"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 justify-center flex-wrap">
                  <button
                    type="button"
                    onClick={() => submitDemoRsvp(true)}
                    className="bg-emerald-800 hover:bg-emerald-700 text-gold-light font-dangrek font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-md transition-all active:scale-95 border border-gold hover:scale-105"
                  >
                    ✓ នឹងចូលរួម ({guestCount} នាក់)
                  </button>
                  <button
                    type="button"
                    onClick={() => submitDemoRsvp(false)}
                    className="bg-sage-50 hover:bg-sage-100 text-emerald-900 font-dangrek font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm transition-all active:scale-95 border border-sage-300 hover:scale-105"
                  >
                    ✕ មិនបានចូលរួម
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 4. Guestbook & Blessing Wall */}
          <div className="white-gold-card reveal-card relative z-10" id="guestbook-section">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-1.5 bg-emerald-800 border border-gold/60 text-gold-light px-3.5 py-1 rounded-full text-xs font-dangrek shadow-md mb-2">
                <Sparkles size={12} className="text-gold" />
                <span>សៀវភៅកត់ត្រាពាក្យជូនពរ</span>
                <Sparkles size={12} className="text-gold" />
              </div>
              <h3 className="text-gold-gradient text-xl font-bold font-moulpali mb-1">
                <MessageSquareHeart size={20} className="inline mr-2 text-gold" />
                ក្តារជូនពរសិរីមង្គល
              </h3>
              <p className="font-dancing text-emerald-800 text-sm font-semibold tracking-wider">
                Housewarming Guestbook & Wishes
              </p>
            </div>

            <form onSubmit={submitWish} className="mb-5 text-left">
              <div className="mb-2.5">
                <label className="block text-[11px] font-dangrek text-emerald-900/80 mb-1 font-bold">
                  ឈ្មោះអ្នកជូនពរ៖
                </label>
                <input
                  type="text"
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  placeholder="ឈ្មោះរបស់លោកអ្នក..."
                  maxLength={60}
                  className="w-full bg-white border border-gold/60 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-dangrek text-emerald-900 placeholder:text-emerald-800/40 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div className="mb-2.5">
                <label className="block text-[11px] font-dangrek text-emerald-900/80 mb-1 font-bold">
                  ខ្លឹមសារពាក្យជូនពរ៖
                </label>
                <textarea
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder="សូមសរសេរពាក្យជូនពរសម្រាប់គេហដ្ឋានថ្មី..."
                  maxLength={350}
                  rows={3}
                  className="w-full bg-white border border-gold/60 rounded-xl p-3 text-xs sm:text-sm font-dangrek text-emerald-900 placeholder:text-emerald-800/40 focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                />
              </div>

              {/* Blessing Charm Picker */}
              <div className="mb-3">
                <p className="text-[10px] font-dangrek font-bold text-emerald-900/80 mb-1.5">
                  ជ្រើសរើសនិមិត្តសញ្ញាជូនពរ៖
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {INVITATION_CONFIG.blessingCharms.map((charm) => (
                    <button
                      key={charm.id}
                      type="button"
                      onClick={() => setSelectedCharm(charm.labelKh)}
                      className={`charm-chip ${selectedCharm === charm.labelKh ? "selected" : ""}`}
                    >
                      {charm.labelKh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preset Housewarming Wishes */}
              <div className="mb-3">
                <p className="text-[10px] font-dangrek text-emerald-800/65 mb-1.5">
                  ចុចជ្រើសរើសពាក្យជូនពររហ័ស៖
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {INVITATION_CONFIG.presetWishes.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setWishMessage((prev) => (prev ? `${prev} ${preset}` : preset))}
                      className="preset-chip font-dangrek"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  disabled={!wishMessage.trim()}
                  className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 disabled:opacity-50 text-gold-light font-dangrek text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full border border-gold shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Send size={14} className="text-gold" />
                  <span>ផ្ញើពាក្យជូនពរ</span>
                </button>
                <span className="text-[10px] text-emerald-800/60 font-dangrek">
                  {wishMessage.length} / 350
                </span>
              </div>

              {wishResult && (
                <p className="text-xs font-dangrek font-bold text-emerald-900 mt-2.5 p-2 bg-amber-50 rounded-lg border border-gold/40 text-center">
                  {wishResult}
                </p>
              )}
            </form>

            {/* Wish Stream */}
            <div className="mt-4 pt-3 border-t border-gold/30">
              <p className="text-xs font-dangrek font-bold text-emerald-900/85 mb-2.5 text-left flex items-center gap-1.5">
                <Sparkles size={12} className="text-gold" />
                <span>ពាក្យជូនពរពីភ្ញៀវកិត្តិយស ({wishes.length})</span>
              </p>
              <div className="max-h-[340px] overflow-y-auto space-y-2.5 pr-1">
                {wishes.map((w) => (
                  <div key={w.id} className="blessing-card-item">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-800 text-gold-light text-[10px] font-bold flex items-center justify-center border border-gold/60 shadow-sm shrink-0">
                          {w.name.slice(0, 1)}
                        </span>
                        <h4 className="font-moulpali text-xs text-emerald-900 font-bold line-clamp-1">
                          {w.name}
                        </h4>
                      </div>
                      <span className="text-[9px] text-emerald-800/55 font-dangrek">
                        {new Date(w.createdAt).toLocaleDateString("km-KH", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <p className="text-xs font-dangrek text-emerald-900/85 leading-relaxed pl-8">
                      « {w.message} »
                    </p>
                    {w.charm && <span className="wish-charm-badge">{w.charm}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5. KHQR Demo Section */}
          <div className="white-gold-card reveal-card relative z-10" id="khqr-section">
            <h3 className="text-gold-gradient text-lg font-bold font-moulpali mb-1 romantic-text stagger-1">
              <Gift size={18} className="inline mr-1 text-gold" />
              ចូលរួមអបអរសាទរ (KHQR Demo)
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800/75 mb-3 font-dangrek romantic-text stagger-2">
              សូមអរគុណចំពោះទឹកចិត្ត និងពរជ័យដ៏ថ្លៃថ្លារបស់លោកអ្នក
            </p>
            <div className="khqr-card-frame romantic-text stagger-3">
              <button
                type="button"
                onClick={() => setShowKhqrModal(true)}
                className="transition-transform hover:scale-[1.03] active:scale-95 focus:outline-none"
                title="ចុចដើម្បីពង្រីក"
              >
                <KhqrDemoGraphic compact />
              </button>
              <p className="text-xs text-emerald-900/75 mt-2.5 font-dangrek font-semibold">
                {INVITATION_CONFIG.khqr.noteKh}
              </p>
              <button
                type="button"
                onClick={() => setShowKhqrModal(true)}
                className="mt-2.5 inline-flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 text-gold-light font-dangrek text-xs font-bold px-4 py-1.5 rounded-full border border-gold/70 shadow-md transition-all active:scale-95"
              >
                <ZoomIn size={14} className="text-gold" />
                <span>ពង្រីកមើល KHQR គំរូ</span>
              </button>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-6 text-center text-xs text-emerald-800/85 font-dangrek reveal-card pb-10 flex flex-col items-center relative z-10">
            <p className="mb-2">ដោយក្តីគោរព និងរាប់អានដ៏ជ្រាលជ្រៅពីម្ចាស់គេហដ្ឋាន</p>
            <HousewarmingCrestSvg className="w-36 h-auto drop-shadow-sm" />
            <p className="text-gold-dark font-preahvihear text-xs font-bold mt-1">
              {INVITATION_CONFIG.hostMaleKh} &amp; {INVITATION_CONFIG.hostFemaleKh}
            </p>
          </footer>
        </main>

        {/* Gallery Lightbox Modal */}
        {lightboxIdx !== null && INVITATION_CONFIG.gallery[lightboxIdx] && (
          <div className="lightbox-overlay" onClick={() => setLightboxIdx(null)}>
            <div
              className="relative flex flex-col items-center max-w-[92vw] sm:max-w-[410px]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="absolute -top-3.5 -right-3.5 z-30 bg-emerald-900 text-gold-light border border-gold rounded-full p-2 shadow-2xl hover:scale-110 active:scale-95 transition-all"
                aria-label="Close photo preview"
              >
                <X size={18} />
              </button>

              <div className="relative w-full">
                <img
                  src={INVITATION_CONFIG.gallery[lightboxIdx].src}
                  alt={INVITATION_CONFIG.gallery[lightboxIdx].captionEn}
                  className="w-full max-h-[72vh] object-contain rounded-2xl border-2 border-gold shadow-2xl bg-[#faf6ee]"
                />
                <button
                  type="button"
                  onClick={() => stepLightboxPhoto(-1)}
                  className="villa-tour-nav-btn left-2"
                  aria-label="រូបភាពមុន"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightboxPhoto(1)}
                  className="villa-tour-nav-btn right-2"
                  aria-label="រូបភាពបន្ទាប់"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="mt-3 text-center bg-emerald-900/90 border border-gold/50 px-5 py-1.5 rounded-full flex items-center gap-2">
                <span className="text-[10px] font-sans font-bold text-gold">
                  {String(lightboxIdx + 1).padStart(2, "0")}/{String(INVITATION_CONFIG.gallery.length).padStart(2, "0")}
                </span>
                <p className="text-xs font-dangrek font-bold text-gold-light">
                  {INVITATION_CONFIG.gallery[lightboxIdx].captionKh}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* KHQR Zoom Lightbox Modal */}
        {showKhqrModal && (
          <div className="lightbox-overlay" onClick={() => setShowKhqrModal(false)}>
            <div
              className="relative flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowKhqrModal(false)}
                className="absolute -top-3.5 -right-3.5 z-30 bg-emerald-900 text-gold-light border border-gold rounded-full p-2 shadow-2xl hover:scale-110 active:scale-95 transition-all"
                aria-label="Close KHQR preview"
              >
                <X size={18} />
              </button>
              <KhqrDemoGraphic />
              <p className="mt-3 text-xs font-dangrek text-gold-light bg-emerald-900/90 border border-gold/50 px-4 py-1.5 rounded-full">
                រូបភាព KHQR គំរូសម្រាប់បង្ហាញភ្ញៀវ (Demo Preview)
              </p>
            </div>
          </div>
        )}

        {/* Floating Elevator Auto-Scroll Bar */}
        {isOpen && (showElevator || isAutoScrolling) && (
          <div className="elevator-floating-bar">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsAutoScrolling((prev) => !prev);
              }}
              className="elevator-btn"
              title={isAutoScrolling ? "ចុចដើម្បីផ្អាក" : "ចុចដើម្បីបន្តរំកិលស្វ័យប្រវត្តិ"}
              aria-label="Toggle elevator auto-scroll"
            >
              {isAutoScrolling ? (
                <>
                  <span className="elevator-pulse-dot" />
                  <span className="font-dangrek text-xs font-bold text-emerald-900 tracking-wide whitespace-nowrap">
                    កំពុងរំកិល
                  </span>
                  <Pause size={14} className="text-gold-dark shrink-0" />
                </>
              ) : (
                <>
                  <Play size={13} className="text-gold-dark fill-gold-dark shrink-0" />
                  <span className="font-dangrek text-xs font-bold text-emerald-900 tracking-wide whitespace-nowrap">
                    រំកិលអាន
                  </span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Interactive Blessing Shower Falling Particles */}
        {showerParticles.map((p) => (
          <span
            key={p.id}
            className="blessing-particle"
            style={{
              left: p.left,
              fontSize: p.fontSize,
              animationDuration: p.animDuration,
              animationDelay: p.delay,
            }}
          >
            {p.emoji}
          </span>
        ))}

        {/* Floating Blessing Shower FAB */}
        {isOpen && (
          <div className="floating-blessing-fab-wrap">
            <button
              type="button"
              onClick={triggerBlessingShower}
              className="floating-blessing-fab group"
              title="បាចផ្កាជូនពរគេហដ្ឋានថ្មី"
              aria-label="Interactive Blessing Shower"
            >
              <span className="text-xl group-hover:scale-125 transition-transform duration-200">🏡</span>
              <span className="text-[9px] font-moulpali text-emerald-950 font-bold tracking-tighter">
                ជូនពរ
              </span>
              <span className="blessing-count-bubble">
                {blessingCount > 999 ? "999+" : blessingCount}
              </span>
            </button>

            {showPopScore && (
              <div key={popKey} className="blessing-pop-score">
                +1 ✨
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
