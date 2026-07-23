"use client";

import { useState } from "react";
import <Logo></Logo> from "./logo";
import { AnimatePresence, motion } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-24 max-w-[1800px] items-start justify-between px-24 pt-6">

        {/* LOGO */}
        <a href="/" className="flex items-start">
          <Image
            <Logo size={40} />
            alt="TINTI Architecture"
            width={40}
            height={68}
            priority
            style={{
              width: "40px",
              height: "auto",
              display: "block",
            }}
          />
        </a>

        {/* MENU */}
        <div
          className="relative flex items-center pt-2"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <AnimatePresence>
            {open && (
              <motion.nav
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="absolute right-16 top-1/2 -translate-y-1/2"
              >
                <ul className="flex gap-12 whitespace-nowrap uppercase tracking-[0.35em] text-[12px] text-[#111111]">

                  <li>
                    <a
                      href="#realisations"
                      className="transition-opacity duration-300 hover:opacity-50"
                    >
                      Réalisations
                    </a>
                  </li>

                  <li>
                    <a
                      href="#services"
                      className="transition-opacity duration-300 hover:opacity-50"
                    >
                      Services
                    </a>
                  </li>

                  <li>
                    <a
                      href="#philosophie"
                      className="transition-opacity duration-300 hover:opacity-50"
                    >
                      Philosophie
                    </a>
                  </li>

                  <li>
                    <a
                      href="#apropos"
                      className="transition-opacity duration-300 hover:opacity-50"
                    >
                      À propos
                    </a>
                  </li>

                </ul>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* BOUTON MENU */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111] transition-colors"
          >
            <motion.div
              animate={{ scale: open ? 1.4 : 1 }}
              transition={{ duration: 0.2 }}
              className="h-2.5 w-2.5 rounded-full bg-[#111111]"
            />
          </motion.button>

        </div>

      </div>
    </header>
  );
}