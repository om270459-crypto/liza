"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../Button";
import { MoveRight } from "lucide-react";

const Card = ({ text }) => {
  const [flipped, setFlipped] = React.useState(false);

  return (
    <div
      className="relative w-60 h-60 [perspective:1000px] group cursor-pointer select-none"
      onClick={() => setFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setFlipped((v) => !v);
      }}
      aria-pressed={flipped}
    >
      <div
        className={[
          "relative w-full h-full transition-transform duration-700 will-change-transform",
          "[transform-style:preserve-3d]",
          "md:group-hover:[transform:rotateY(180deg)]",
          flipped ? "[transform:rotateY(180deg)]" : "",
        ].join(" ")}
      >
        {/* FRONT (كان Back قبل كده) */}
        <div
          className="
            absolute inset-0 rounded-xl
            bg-rose-500 p-4 shadow-xl flex flex-col justify-center text-center
            border-2 border-rose-200 overflow-hidden text-white
            [backface-visibility:hidden] [-webkit-backface-visibility:hidden]
          "
        >
          <p className="text-sm font-semibold leading-relaxed">
            You mean a lot to me 🤍
          </p>

          <p className="mt-2 text-[10px] text-white/80">Tap / Hover to flip</p>
        </div>

        {/* BACK (كان Front قبل كده) */}
        <div
          className="
            absolute inset-0 rounded-xl
            bg-white p-4 shadow-xl flex flex-col justify-center text-center
            border-2 border-rose-100 overflow-hidden
            [transform:rotateY(180deg)]
            [backface-visibility:hidden] [-webkit-backface-visibility:hidden]
          "
        >
          <div className="h-36 overflow-auto flex items-start">
            <p className="text-sm text-gray-700 font-medium leading-relaxed my-auto">
              {text}
            </p>
          </div>

          <p className="mt-2 text-[10px] text-rose-400/80">Tap to go back</p>
        </div>
      </div>
    </div>
  );
};

export default function ComplimentsScreen({ onNext }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-4xl md:text-5xl text-balance font-dancing font-semibold text-rose-500/85 mb-12 z-10 text-center">
        My favorite things about you
      </h2>

      <div className="relative w-full max-w-md h-[600px] flex items-center justify-center">
        <div className="absolute top-0 max-[366px]:left-0 left-3 md:left-14 z-10 -rotate-6">
          <Card
            text="I love you more than words can ever say,
My heart feels calm whenever I hear your voice,
And I hope to stay by your side forever 💕"
          />
        </div>

        <div className="absolute top-32 md:top-40 max-[366px]:right-0 right-4 md:right-14 z-20 rotate-12">
          <Card text="I love how your eyes light up when you talk about things you love." />
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 -rotate-2">
          <Card text="Your laugh is literally my favorite sound in the entire universe. Never stop." />
        </div>
      </div>

      <Button onClick={onNext} className="mt-8">
        One more thing <MoveRight size={18} className="mt-0.5" />
      </Button>
    </motion.div>
  );
}
