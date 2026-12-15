"use client";

import { createContext, useContext, useEffect, useState } from "react";

type NavThemeContextValue = {
  forced: boolean;
  setForced: (value: boolean) => void;
  minimal: boolean;
  setMinimal: (value: boolean) => void;
};

const NavThemeContext = createContext<NavThemeContextValue>({
  forced: false,
  setForced: () => {},
  minimal: false,
  setMinimal: () => {},
});

/**
 * 상단 내비의 표시 방식을 화면이 정하기 위한 컨텍스트.
 * - forced: 어두운 헤더 이미지가 없는 화면에서 내비를 불투명으로 강제
 * - minimal: 히어로 영상이 떠 있는 동안처럼 로고와 메뉴를 숨기고 후원 버튼만 남김
 */
export function NavThemeProvider({ children }: { children: React.ReactNode }) {
  const [forced, setForced] = useState(false);
  const [minimal, setMinimal] = useState(false);
  return (
    <NavThemeContext value={{ forced, setForced, minimal, setMinimal }}>
      {children}
    </NavThemeContext>
  );
}

/** 현재 화면이 내비를 불투명으로 강제하는지 */
export const useNavSolid = () => useContext(NavThemeContext).forced;

/** 현재 화면이 내비의 로고와 메뉴를 숨기길 원하는지 */
export const useNavMinimal = () => useContext(NavThemeContext).minimal;

/** 렌더되어 있는 동안 상단 내비를 불투명으로 유지한다 (404, 에러 화면 등) */
export function ForceSolidNav() {
  const { setForced } = useContext(NavThemeContext);
  useEffect(() => {
    setForced(true);
    return () => setForced(false);
  }, [setForced]);
  return null;
}

/**
 * active인 동안 내비의 로고와 메뉴를 숨긴다 (후원 버튼은 남는다).
 * false가 되거나 컴포넌트가 사라지면(다른 페이지로 이동) 바로 풀린다.
 */
export function useMinimalNav(active: boolean) {
  const { setMinimal } = useContext(NavThemeContext);
  useEffect(() => {
    if (!active) return;
    setMinimal(true);
    return () => setMinimal(false);
  }, [active, setMinimal]);
}
