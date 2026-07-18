import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary/25 text-amber-900",
        secondary: "border-stone-200 bg-stone-100 text-stone-600",
        outline: "border-stone-200 text-stone-700 bg-white",
        gold: "border-amber-300 bg-amber-100 text-amber-800",
        silver: "border-stone-300 bg-stone-100 text-stone-700",
        bronze: "border-orange-300 bg-orange-100 text-orange-800",
        section: "border-sky-200 bg-sky-50 text-sky-700 font-medium",
        points: "border-stone-900 bg-stone-900 text-white font-bold px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
