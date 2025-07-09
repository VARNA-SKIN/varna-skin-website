import React, { useEffect, useState, useRef } from "react";

const GRAND_OPENING_DATE = new Date("2025-06-22T00:00:00");

function getTimeRemaining() {
  const now = new Date();
  const total = GRAND_OPENING_DATE.getTime() - now.getTime();
  const days = Math.max(0, Math.floor(total / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((total / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((total / 1000 / 60) % 60));
  const seconds = Math.max(0, Math.floor((total / 1000) % 60));
  return { total, days, hours, minutes, seconds };
}

const GrandOpeningPopup: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    // Only show if not previously closed in this session
    return !sessionStorage.getItem("grandOpeningPopupClosed");
  });
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    // Focus the close button for accessibility
    popupRef.current?.querySelector<HTMLButtonElement>("button[aria-label='Close announcement']")?.focus();
    // ESC key closes popup
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem("grandOpeningPopupClosed", "true");
  };

  if (!visible) return null;

  return (
    <div
      ref={popupRef}
      role="dialog"
      aria-modal="true"
      aria-label="Grand Opening Announcement"
      tabIndex={-1}
      className="fixed inset-0 z-[1000] flex items-center justify-center px-2 sm:px-0"
      style={{ pointerEvents: "none" }}
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-[#1C2A3A]/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
        style={{ pointerEvents: "auto" }}
        onClick={handleClose}
      />
      {/* Pop-up Banner */}
      <div
        className="relative w-full max-w-md sm:max-w-lg bg-white rounded-2xl shadow-2xl border-4 border-[#00BFA6] flex flex-col items-center p-6 sm:p-8 animate-slide-in"
        style={{ pointerEvents: "auto" }}
      >
        {/* Close Button */}
        <button
          aria-label="Close announcement"
          onClick={handleClose}
          className="absolute top-3 right-3 text-[#1C2A3A] hover:text-[#F7931E] focus:outline-none focus:ring-2 focus:ring-[#00BFA6] rounded-full bg-white border border-[#4F4F4F] w-8 h-8 flex items-center justify-center"
        >
          <span aria-hidden="true" className="text-2xl font-bold">×</span>
        </button>
        {/* Announcement Content */}
        <div className="flex flex-col items-center text-center gap-2">
          <span className="uppercase text-xl font-bold tracking-widest text-[#F7931E] mb-1">Grand Opening on <br /> <span className="font-bold text-[#00BFA6]">July 27, 2025</span>!</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] mb-2" style={{textShadow: "0 2px 8px #fff8"}}>
             Varna's Skin, Laser & Hair Transplant Clinic
          </h2>
          <p className="text-[#4F4F4F] font-medium mb-2">Join us for the grand launch of our state-of-the-art clinic, where beauty meets advanced dermatological care! Led by Dr. Anusha, our expert team offers transformative treatments for skin, laser, and hair transplant solutions tailored to your needs. Experience radiant skin and renewed confidence with our cutting-edge technology and personalized care.</p>
          {/* Address Section */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg w-full">
            <div className="flex items-center justify-center gap-2 mb-2">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#00BFA6" 
                strokeWidth="2"
                className="flex-shrink-0"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <h3 className="text-lg font-semibold text-[#1C2A3A]">Visit Us</h3>
            </div>
            <p className="text-[#4F4F4F] text-sm leading-relaxed">
              1st floor, above CumexDiagnostics,<br />
              Palakottalu, Gayatrisestates,<br />
              Kurnool - 518002
            </p>
          </div>
        </div>
      </div>
      {/* Animation Styles */}
      <style>{`
        @keyframes slide-in {
          0% { transform: translateY(-40px) scale(0.98); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-slide-in {
          animation: slide-in 0.7s cubic-bezier(0.23, 1, 0.32, 1);
        }
      `}</style>
    </div>
  );
};

export default GrandOpeningPopup; 