"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingWhatsApp() {
  const [isBusinessHours, setIsBusinessHours] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 6 = Saturday
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const timeInMinutes = hours * 60 + minutes;

      // Business hours: Mon-Fri 07:00-17:00, Sat 08:00-13:00
      let open = false;
      if (day >= 1 && day <= 5) {
        // Monday - Friday: 07:00 - 17:00 (420 - 1020 minutes)
        open = timeInMinutes >= 420 && timeInMinutes < 1020;
      } else if (day === 6) {
        // Saturday: 08:00 - 13:00 (480 - 780 minutes)
        open = timeInMinutes >= 480 && timeInMinutes < 780;
      }
      // Sunday: closed

      setIsBusinessHours(open);
    };

    checkBusinessHours();
    const interval = setInterval(checkBusinessHours, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 whitespace-nowrap"
          >
            <div className="bg-card border border-border rounded-xl px-4 py-3 shadow-xl flex items-center gap-3 text-step-0">
              {isBusinessHours ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-medium text-foreground">Support Desk — Online</span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span className="font-medium text-foreground">After Hours — We'll reply next business day</span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/27697823969"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isBusinessHours
            ? "bg-primary text-primary-foreground hover:shadow-[0_0_30px_rgba(14,116,116,0.5)]"
            : "bg-amber-500/90 text-amber-900 hover:shadow-[0_0_30px_rgba(217,119,6,0.5)]"
        }`}
        aria-label={isBusinessHours ? "Contact support desk on WhatsApp — Online" : "Contact support desk on WhatsApp — After hours"}
      >
        <div className="relative flex items-center justify-center">
          <MessageSquare className="w-7 h-7 fill-current" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isBusinessHours ? "bg-primary" : "bg-amber-500"} opacity-75`} />
            <span className={`relative inline-flex rounded-full h-4 w-4 ${isBusinessHours ? "bg-primary/30" : "bg-amber-500/30"}`} />
          </span>
        </div>
      </motion.a>
    </motion.div>
  );
}