import { PAGE_TRANSITION } from "@/util/const";
import { cn } from "@/util/utils";
import { HTMLMotionProps, motion } from "motion/react";
import { forwardRef } from "react";
import Image from "next/image";

export const PageContent = forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  function PageContent({ children, ...props }, ref) {
    return (
      <motion.div
        className={cn(
          "max-xs:p-8 sticky top-0 flex h-min w-full flex-col p-10 max-sm:relative max-sm:min-h-min max-sm:overflow-y-auto max-sm:!pt-10 max-sm:pb-8 sm:h-full sm:max-w-lg sm:min-w-md sm:pt-16",
          props.className,
        )}
      >
        <div className="flex flex-col gap-3">
          <Image
            src="/valentinolaurenzsitorus.png"
            alt="Valentino Laurenz Sitorus"
            width={80}
            height={80}
            className="rounded-full object-cover"
            priority
          />
          <motion.h1
            layoutId="header"
            layout="position"
            className="text-primary xs:mt-2 mt-0 text-2xl font-medium"
          >
            Valentino Laurenz Sitorus
          </motion.h1>
          <p className="text-tertiary text-sm">Valen Lang</p>
        </div>

        <motion.div
          ref={ref}
          initial={PAGE_TRANSITION.initial}
          animate={PAGE_TRANSITION.animate}
          exit={PAGE_TRANSITION.exit}
          transition={PAGE_TRANSITION.transition}
          {...props}
        >
          {children}
        </motion.div>
      </motion.div>
    );
  },
);
