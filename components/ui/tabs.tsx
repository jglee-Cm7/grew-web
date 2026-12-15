"use client";

import { useEffect, useRef, useState } from "react";
import { RevealDisabledContext } from "@/components/ui/motion";

type TabOption = {
  /** 탭 버튼의 id이자 URL 해시(#id). 페이지 안에서 고유해야 한다. */
  id: string;
  label: string;
  content: React.ReactNode;
};

interface TabsProps {
  tabs: TabOption[];
  defaultTab?: string;
  /** 탭 목록의 접근성 이름 (예: "후원 방법") */
  label: string;
}

export function Tabs({ tabs, defaultTab, label }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id);
  // 사용자가 탭을 바꾼 뒤에는 패널만 페이드하고 안쪽 등장 애니메이션은 끈다.
  const [interacted, setInteracted] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // URL 해시(#id)로 들어오면 해당 탭을 고른다. 탭 버튼 id가 해시와 같아 스크롤은 브라우저가 맞춘다.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (tabs.some((tab) => tab.id === hash)) setActiveTab(hash);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [tabs]);

  const select = (id: string, focus = false) => {
    setActiveTab(id);
    setInteracted(true);
    // 기록을 쌓지 않고 스크롤도 움직이지 않게 해시만 바꾼다.
    window.history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    const target = tabs[next];
    if (!target) return;
    event.preventDefault();
    select(target.id, true);
  };

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className="w-full">
      {/* 탭 이름이 한 줄에 다 들어가지 않을 때(큰 글자)만 아래 줄로 내려 이름이 단어 중간에서 끊기지 않게 한다 */}
      <div
        role="tablist"
        aria-label={label}
        className="mb-8 flex w-full flex-wrap gap-2"
      >
        {tabs.map((tab, index) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${tab.id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`min-w-fit flex-1 cursor-pointer rounded-lg px-3 py-4 text-center text-base font-medium transition-[background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep ${selected ? "bg-brand-strong text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <RevealDisabledContext value={interacted}>
        <div
          key={activeTab}
          id={`${activeTab}-panel`}
          role="tabpanel"
          aria-labelledby={activeTab}
          tabIndex={0}
          className={`w-full py-4 ${interacted ? "animate-fade-in" : ""}`}
        >
          {activeContent}
        </div>
      </RevealDisabledContext>
    </div>
  );
}
