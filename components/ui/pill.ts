import { cva } from "class-variance-authority";

export const pill = cva(
  "inline-flex items-center justify-center rounded-full font-semibold transition-[filter] duration-200 hover:brightness-93",
  {
    variants: {
      tone: {
        blue: "bg-brand-blue text-white",
        yellow: "bg-brand-yellow text-forest",
        white: "bg-white text-brand-blue",
      },
      size: {
        hero: "min-h-12 w-[min(100%,260px)] md:min-h-[60px]",
        dialog: "min-h-12 px-4",
        compact: "min-h-11 px-4 text-sm",
        header: "min-h-[42px] px-4 lg:w-[121px]",
        contact: "min-h-[58px] px-6",
      },
    },
    defaultVariants: { tone: "blue", size: "dialog" },
  },
);
