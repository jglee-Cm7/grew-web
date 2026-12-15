import type { Route } from "next";
import Link from "next/link";

/** 링크 없는 버튼이 생기지 않도록 href와 onClick 중 하나는 반드시 받는다. */
type ButtonAction =
  | { href: Route; onClick?: never }
  | { onClick: () => void; href?: never };

type ButtonProps = ButtonAction & {
  children: React.ReactNode;
  variant?: "secondary" | "green";
};

const baseStyles =
  "cursor-pointer rounded-full px-6 py-3 font-medium transition-[color,background-color,border-color,scale] duration-150 ease-out-strong active:scale-[0.97] motion-reduce:transition-colors";

const variantStyles = {
  secondary: "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100",
  green:
    "bg-white text-brand-strong flex items-center justify-center hover:bg-white/90 hover:text-brand-deep",
};

export function Button({
  children,
  href,
  onClick,
  variant = "secondary",
}: ButtonProps) {
  const className = `${baseStyles} ${variantStyles[variant]}`;

  if (href !== undefined) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

interface AnimatedButtonProps {
  href: Route;
  /** 외부 주소를 새 창으로 연다. */
  external?: boolean;
  children: React.ReactNode;
}

const animatedButtonStyles =
  "group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-brand-strong px-8 py-4 font-medium text-brand-strong transition-[color,scale] duration-250 ease-out-strong hover:text-white active:scale-[0.97] motion-reduce:transition-colors";

export function AnimatedButton({
  href,
  external = false,
  children,
}: AnimatedButtonProps) {
  const content = (
    <>
      {/* 왼쪽에서 차오르는 초록 채움 */}
      <span
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-brand-strong transition-transform duration-250 ease-out-strong group-hover:scale-x-100 motion-reduce:transition-none"
        aria-hidden="true"
      />
      {children}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={animatedButtonStyles}
      >
        {content}
        <span className="sr-only"> (새 창에서 열림)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={animatedButtonStyles}>
      {content}
    </Link>
  );
}
