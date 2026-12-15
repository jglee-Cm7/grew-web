"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion, HTMLMotionProps, useInView } from "framer-motion";

/** 강한 ease-out (globals.css의 --ease-out-strong과 같은 곡선) */
const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

/** 화면 하단 10%에 들어오면 등장 */
const IN_VIEW_MARGIN = "0px 0px -10% 0px";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/** 탭 전환처럼 사용자가 방금 바꾼 콘텐츠는 다시 등장시키지 않는다 */
export const RevealDisabledContext = createContext(false);

/**
 * 마운트 시점에 요소가 화면 아래에 있으면 true.
 * 그때만 숨겼다가 스크롤로 등장시키고, 처음부터 화면 안에 있는 요소는 그대로 보여 준다.
 * SSR HTML에는 숨김 스타일이 나가지 않는다.
 */
function useArmed(ref: React.RefObject<HTMLElement | null>) {
  const disabled = useContext(RevealDisabledContext);
  const [armed, setArmed] = useState(false);

  useIsoLayoutEffect(() => {
    if (disabled || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight) {
      // 레이아웃 측정 결과에 따라 첫 페인트 전에 한 번만 숨김 상태로 전환한다.
      setArmed(true);
    }
  }, [disabled, ref]);

  return armed;
}

type MotionDelay = "none" | "short";
/** "none"은 움직임 없이 페이드만 한다. */
type MotionDirection = "up" | "none";

const FADE_DURATION = 0.45;

/** 지연은 짧게. 콘텐츠를 늦게 보여 주지 않는다. */
const delayMap: Record<MotionDelay, number> = {
  none: 0,
  short: 0.05,
};

const getOffset = (direction: MotionDirection) =>
  direction === "up" ? { y: 12 } : {};

interface FadeInProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "viewport" | "transition"
> {
  children: React.ReactNode;
  direction?: MotionDirection;
  delay?: MotionDelay;
  className?: string;
}

export const FadeIn = ({
  children,
  direction = "up",
  delay = "none",
  className,
  ...props
}: FadeInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const armed = useArmed(ref);
  const isInView = useInView(ref, { once: true, margin: IN_VIEW_MARGIN });

  const hidden = {
    opacity: 0,
    ...getOffset(direction),
    transition: { duration: 0 },
  };
  const shown = {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: FADE_DURATION,
      delay: delayMap[delay],
      ease: EASE_OUT_STRONG,
    },
  };

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={armed && !isInView ? hidden : shown}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "variants" | "transition"
> {
  children: React.ReactNode;
  className?: string;
}

export const StaggerContainer = ({
  children,
  className,
  ...props
}: StaggerContainerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const armed = useArmed(ref);
  const isInView = useInView(ref, { once: true, margin: IN_VIEW_MARGIN });

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={armed && !isInView ? "hidden" : "visible"}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.06,
            delayChildren: 0,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "variants" | "transition"
> {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem = ({
  children,
  className,
  ...props
}: StaggerItemProps) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 12, transition: { duration: 0 } },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: EASE_OUT_STRONG },
      },
    }}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);
