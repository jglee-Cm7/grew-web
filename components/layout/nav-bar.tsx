"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavMinimal, useNavSolid } from "./nav-theme";
import { navItems } from "@/lib/site";

/** 헤더를 불투명으로 바꾸는 스크롤 기준(px) */
const SCROLL_THRESHOLD = 10;

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getServerScrolled = () => false;

/** 내부 경로는 next/link, mailto 등은 일반 a */
const isInternal = (href: string) => href.startsWith("/");

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolled,
    getServerScrolled,
  );
  const forcedSolid = useNavSolid();
  const solid = scrolled || forcedSolid;
  // 히어로 영상이 떠 있는 동안(일시정지 포함): 로고와 메뉴를 숨기고 후원 버튼만 남긴다.
  // 스크롤해 내비가 불투명해지면 다시 모두 보인다.
  const minimal = useNavMinimal() && !solid;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // 경로가 바뀌면(링크 이동, 뒤로 가기) 모바일 메뉴와 드롭다운을 닫는다
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }

  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef("");

  const closeMenu = (returnFocus = false) => {
    setIsMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  };

  // 모바일 메뉴가 열린 동안: 배경 스크롤 잠금, 포커스 이동과 가두기, ESC, 데스크톱 폭이 되면 닫기
  useEffect(() => {
    if (!isMenuOpen) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable =
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      const outside = !panelRef.current.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) setIsMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onMq);
    };
  }, [isMenuOpen]);

  // 데스크톱 드롭다운이 열린 동안: 내비 바깥을 누르면 닫기
  const hasDropdown = activeDropdown !== null;
  useEffect(() => {
    if (!hasDropdown) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setActiveDropdown(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [hasDropdown]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openDropdown = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setActiveDropdown(label);
  };
  // 트리거와 패널 사이 틈, 대각선 이동에서 깜빡이지 않도록 조금 늦게 닫는다
  const closeDropdownSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActiveDropdown(null), 120);
  };

  // 흰 배경에서는 hover를 진한 초록(4.7:1)으로, 사진 위에서는 초록 글자가 묻히므로 흰색을 유지하고 밑줄로만 표시한다
  const topLinkColor = solid
    ? "text-gray-700 hover:text-brand-strong"
    : "text-white";
  // 숨길 때는 opacity가 끝난 뒤 visibility가 바뀌고, 보일 때는 바로 바뀐다.
  // 자리는 그대로 두어 후원 버튼이 움직이지 않는다. 움직임이 없어 동작 줄이기에서도 유지한다.
  const minimalHide = minimal
    ? "invisible opacity-0 transition-[opacity,visibility] duration-200 ease-out-strong"
    : "opacity-100 transition-opacity duration-200 ease-out-strong";
  // 밑줄: 흰 배경에서는 UI 기준(3:1)을 넘는 진한 초록(4.7:1), 사진 위에서는 밝은 브랜드 초록
  const underline = (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 ${solid ? "bg-brand-strong" : "bg-white"} transition-transform duration-200 ease-out-strong group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-expanded:scale-x-100 motion-reduce:transition-none`}
    />
  );

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 right-0 left-0 z-50 w-full transition-[background-color,box-shadow] duration-200 ease-out-strong ${
        solid ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      {/* Inner container with responsive width */}
      <div className="mx-auto w-[95%] sm:w-[95%] md:w-[90%] lg:w-[85%]">
        {/* Main navbar row with logo and navigation */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo - left side: 두 장을 겹쳐 두고 opacity만 바꾼다 */}
          <div inert={minimal} className={`flex-shrink-0 ${minimalHide}`}>
            <Link href="/" aria-label="그루 홈" className="block w-28 sm:w-36">
              {/* 부제가 없는 컬러 로고도 흰 로고의 글자 폭(약 92px)에 맞춘다. */}
              <div className="relative mx-auto h-8 w-24">
                <Image
                  src="/logo/logo-white-all.svg"
                  alt=""
                  fill
                  preload
                  className={`object-contain transition-opacity duration-200 ease-out-strong ${
                    solid ? "opacity-0" : "opacity-100"
                  }`}
                />
                <Image
                  src="/logo/logo-header.svg"
                  alt=""
                  fill
                  className={`object-contain transition-opacity duration-200 ease-out-strong ${
                    solid ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </Link>
          </div>

          {/* Navigation - right side with responsive width */}
          <div className="hidden items-center space-x-8 md:flex lg:space-x-10">
            {navItems.map((item, index) => {
              const topClass = `group relative font-medium transition-colors duration-200 ease-out-strong ${topLinkColor}`;

              if (!item.children) {
                return (
                  <div
                    key={item.label}
                    inert={minimal}
                    className={`group relative ${minimalHide}`}
                  >
                    {isInternal(item.href) ? (
                      <Link
                        href={item.href}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className={topClass}
                      >
                        {item.label}
                        {underline}
                      </Link>
                    ) : (
                      <a href={item.href} className={`block ${topClass}`}>
                        {item.label}
                        {underline}
                      </a>
                    )}
                  </div>
                );
              }

              const isOpen = activeDropdown === item.label;
              const panelId = `nav-sub-${index}`;
              return (
                <div
                  key={item.label}
                  inert={minimal}
                  className={`group relative ${minimalHide}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") openDropdown(item.label);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") closeDropdownSoon();
                  }}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setActiveDropdown((cur) =>
                        cur === item.label ? null : cur,
                      );
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && isOpen) {
                      setActiveDropdown(null);
                      triggerRefs.current[item.label]?.focus();
                    }
                  }}
                >
                  <button
                    type="button"
                    ref={(el) => {
                      triggerRefs.current[item.label] = el;
                    }}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onPointerDown={(e) => {
                      lastPointer.current = e.pointerType;
                    }}
                    onClick={(e) => {
                      // 마우스는 hover로 이미 열려 있으므로 클릭이 닫지 않게 하고,
                      // 터치와 키보드(detail 0)는 열고 닫기를 토글한다
                      const viaMouse =
                        lastPointer.current === "mouse" && e.detail > 0;
                      lastPointer.current = "";
                      if (viaMouse && isOpen) return;
                      window.clearTimeout(closeTimer.current);
                      setActiveDropdown(isOpen ? null : item.label);
                    }}
                    className={`block ${topClass}`}
                  >
                    {item.label}
                    {underline}
                  </button>

                  {/* Invisible spacer to bridge the gap */}
                  <div className="absolute top-full left-0 h-4 w-full"></div>

                  {/* Dropdown for subpages */}
                  <div
                    id={panelId}
                    inert={!isOpen}
                    className={`absolute top-[calc(100%+4px)] left-1/2 z-10 w-28 origin-top -translate-x-1/2 rounded-md bg-white py-1 ease-out-strong motion-reduce:translate-y-0 motion-reduce:scale-100 ${
                      isOpen
                        ? "visible translate-y-0 scale-100 opacity-100 transition-[opacity,translate,scale] duration-150"
                        : "invisible -translate-y-1 scale-[0.97] opacity-0 transition-[opacity,translate,scale,visibility] duration-100"
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        aria-current={
                          pathname === child.href ? "page" : undefined
                        }
                        onClick={() => setActiveDropdown(null)}
                        className="block px-2 py-2 text-center text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-deep"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Donation button */}
            <Link
              href="/give"
              aria-current={pathname === "/give" ? "page" : undefined}
              className="rounded-md bg-brand-strong px-3 py-2 font-medium text-white hover:bg-brand-deep lg:px-4 lg:py-2"
            >
              후원안내
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`hit-area inline-flex items-center justify-center rounded-md p-2 transition-[color,scale] duration-200 ease-out-strong active:scale-[0.94] active:duration-100 motion-reduce:transition-colors ${
                solid
                  ? "text-gray-700 hover:text-gray-900"
                  : "text-white hover:text-gray-100"
              }`}
            >
              {isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - Full screen overlay with slide-in animation.
          열 때는 visibility를 바로 바꿔 즉시 포커스할 수 있게 하고(전환 목록에서 제외),
          닫을 때는 전환이 끝난 뒤 hidden이 되어 포커스와 접근성 트리에서 빠진다 */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="전체 메뉴"
        inert={!isMenuOpen}
        className={`fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-white motion-reduce:translate-x-0 motion-reduce:duration-150 md:hidden ${
          isMenuOpen
            ? "visible translate-x-0 transition-[translate] duration-300 ease-drawer motion-reduce:opacity-100 motion-reduce:transition-[opacity]"
            : "invisible translate-x-full transition-[translate,visibility] duration-200 ease-out-strong motion-reduce:opacity-0 motion-reduce:transition-[opacity,visibility]"
        }`}
      >
        {/* Close button */}
        <div className="absolute top-4 right-4">
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => closeMenu(true)}
            className="hit-area rounded-md p-2 transition-[scale] duration-100 ease-out-strong active:scale-[0.94] motion-reduce:transition-none"
          >
            <svg
              className="h-6 w-6 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Menu content */}
        <div className="@container px-8 py-12">
          {/* Menu grid: 큰 글자에서 두 칸에 "개척자들을" 같은 어절이 들어가지 않으면 한 칸으로 */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 @min-[15rem]:grid-cols-2">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label}>
                    <p className="mb-6 text-xl font-bold">{item.label}</p>
                    <ul className="space-y-4">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className="hit-area block text-gray-700 [--hit-h:40px]"
                            onClick={() => closeMenu(pathname === child.href)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              const linkClass =
                "hit-area mb-6 block text-xl font-bold text-gray-700 hover:text-brand-strong";
              return (
                <div key={item.label}>
                  {isInternal(item.href) ? (
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={linkClass}
                      onClick={() => closeMenu(pathname === item.href)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className={linkClass}
                      onClick={() => closeMenu(true)}
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Horizontal divider */}
          <div className="my-8 border-t border-gray-200"></div>

          {/* Donation button: 폭은 예전 px-16과 같은 184px, 큰 글자에서는 메뉴 폭을 넘지 않게 줄인다 */}
          <div className="flex justify-center">
            <Link
              href="/give"
              aria-current={pathname === "/give" ? "page" : undefined}
              className="w-46 max-w-full rounded-full bg-brand-strong px-4 py-3 text-center font-medium text-white hover:bg-brand-deep"
              onClick={() => closeMenu(pathname === "/give")}
            >
              후원하기
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
