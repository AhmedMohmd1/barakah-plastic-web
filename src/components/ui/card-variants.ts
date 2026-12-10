import { cva } from "class-variance-authority"

export const cardVariants = cva("border bg-card text-card-foreground", {
  variants: {
    variant: {
      default: "rounded-lg shadow-sm",
      elevated: "rounded-2xl border-border/50 shadow-sm",
      interactive:
        "rounded-2xl border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})
