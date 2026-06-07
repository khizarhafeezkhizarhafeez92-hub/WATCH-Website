"use client";

import { motion } from "framer-motion";
import type { CartStep } from "./cart-utils";
import { STEPS } from "./cart-utils";

type ProgressIndicatorProps = {
  currentStep: CartStep;
};

const stepOrder: CartStep[] = ["cart", "details", "payment", "success"];

function stepIndex(step: CartStep) {
  return stepOrder.indexOf(step);
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const current = stepIndex(currentStep);

  return (
    <div className="w-full px-4 sm:px-0">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-1/2 left-8 right-8 sm:left-12 sm:right-12 h-0.5 -translate-y-1/2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 to-green-500"
            initial={{ width: "0%" }}
            animate={{ width: `${(current / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </div>
        {STEPS.map((step, index) => {
          const isActive = index <= current;
          const isCurrent = index === current;
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold border-2 transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-blue-600 to-emerald-500 border-white/30 text-white shadow-lg shadow-blue-500/30"
                    : "bg-black/40 border-white/10 text-white/40 backdrop-blur-sm"
                }`}
                animate={isCurrent ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                {index + 1}
              </motion.div>
              <span
                className={`text-[10px] sm:text-xs font-medium tracking-wide ${
                  isActive ? "text-white" : "text-white/40"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
