"use client";

import { createContext, useContext, useEffect, useState } from "react";

type NavSolidContextValue = {
  forced: boolean;
  setForced: (value: boolean) => void;
};

const NavSolidContext = createContext<NavSolidContextValue>({
  forced: false,
  setForced: () => {},
});

/** 어두운 헤더 이미지가 없는 화면에서 상단 내비를 불투명으로 강제하기 위한 컨텍스트 */
export function NavThemeProvider({ children }: { children: React.ReactNode }) {
  const [forced, setForced] = useState(false);
  return (
    <NavSolidContext value={{ forced, setForced }}>{children}</NavSolidContext>
  );
}

/** 현재 화면이 내비를 불투명으로 강제하는지 */
export const useNavSolid = () => useContext(NavSolidContext).forced;

/** 렌더되어 있는 동안 상단 내비를 불투명으로 유지한다 (404, 에러 화면 등) */
export function ForceSolidNav() {
  const { setForced } = useContext(NavSolidContext);
  useEffect(() => {
    setForced(true);
    return () => setForced(false);
  }, [setForced]);
  return null;
}
