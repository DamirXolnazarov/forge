"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCards, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import "swiper/css";

interface Agent {
  name: string;
  role: string;
  description: string;
  accent: string;
  glow: string;
}

const agents: Agent[] = [
  {
    name: "Planner",
    role: "Agent 01",
    description:
      "Breaks your goal into a real plan — scoped tasks, dependencies, and an order of operations before a single line is written.",
    accent: "var(--accent-tertiary)",
    glow: "0 0 32px rgba(0,212,255,0.2)",
  },
  {
    name: "Builder",
    role: "Agent 02",
    description:
      "Writes and ships the code, commit by commit, keeping the repo's context and conventions intact across every session.",
    accent: "var(--accent)",
    glow: "0 0 32px rgba(0,255,136,0.2)",
  },
  {
    name: "Reviewer",
    role: "Agent 03",
    description:
      "Checks the work — tests, edge cases, regressions — before it reaches you, so review is a formality, not a chore.",
    accent: "var(--accent-secondary)",
    glow: "0 0 32px rgba(255,0,255,0.2)",
  },
];

export default function AgentShowcase() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Meet the team
        </p>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          Three agents. One goal.
        </h2>
      </div>

      <div className="flex w-full items-center justify-center overflow-visible px-2 sm:px-4">
        <AgentCardCarousel agents={agents} />
      </div>
    </section>
  );
}

const AgentCardCarousel = ({ agents }: { agents: Agent[] }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative w-full max-w-3xl px-10 sm:px-14"
    >
      <style>{`
        .agent-carousel {
          padding: 12px 0 72px !important;
          overflow: hidden;
        }
        .agent-carousel .swiper-wrapper {
          will-change: transform;
        }
        .agent-carousel .swiper-slide {
          transition: transform 0.45s ease, opacity 0.25s ease;
        }
        .agent-carousel .swiper-slide:not(.swiper-slide-active) {
          opacity: 0.62;
        }
        .agent-carousel .swiper-pagination {
          bottom: 16px !important;
        }
        .agent-carousel .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.16);
          opacity: 1;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .agent-carousel .swiper-pagination-bullet-active {
          background: var(--accent);
          transform: scale(1.05);
        }
      `}</style>

      <button
        type="button"
        aria-label="Previous agent"
        className="agent-nav-btn agent-nav-prev"
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <ChevronLeftIcon className="h-5 w-5 text-foreground" />
      </button>

      <button
        type="button"
        aria-label="Next agent"
        className="agent-nav-btn agent-nav-next"
        onClick={() => swiperRef.current?.slideNext()}
      >
        <ChevronRightIcon className="h-5 w-5 text-foreground" />
      </button>

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        spaceBetween={16}
        slidesPerView={1}
        centeredSlides={true}
        effect="cards"
        grabCursor={true}
        loop={true}
        speed={560}
        resistanceRatio={0.6}
        threshold={6}
        cardsEffect={{ perSlideOffset: 14, perSlideRotate: 7, slideShadows: false }}
        pagination={{ clickable: true }}
        className="agent-carousel mx-auto h-[420px] w-full max-w-[420px] sm:h-[460px] sm:max-w-[520px]"
        modules={[EffectCards, Pagination]}
      >
        {agents.map((agent, i) => (
          <SwiperSlide key={agent.name} className="chamfer">
            <div
              className="glass-panel chamfer flex h-full w-full flex-col justify-between p-7"
              style={{
                background: `rgba(12, 14, 23, 0.97)`,
                borderColor: `rgba(255, 255, 255, 0.08)`,
                boxShadow: `0 16px 40px rgba(0, 0, 0, 0.28)`,
              }}
            >
              <div>
                <span
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: agent.accent }}
                >
                  {agent.role}
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-foreground">
                  {agent.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {agent.description}
              </p>
              <div
                className="h-px w-full"
                style={{ background: `linear-gradient(90deg, ${agent.accent}, transparent)` }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
};

/**
 * Adapted from Skiper 48 (Carousel_002) by @gurvinder-singh02 — https://gxuri.me
 * Original: Swiper effect="cards" image carousel.
 * Adaptation: placeholder image slides replaced with glass agent cards
 * (Planner / Builder / Reviewer); navigation rebuilt as real buttons wired
 * to the Swiper instance (onSwiper + slideNext/slidePrev) instead of
 * nextEl/prevEl CSS-class targeting, since that approach left the buttons
 * unstyled and unclickable. Attribution retained per Skiper UI free license.
 */