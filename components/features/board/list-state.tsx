"use client";

import type { Route } from "next";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowLeft } from "lucide-react";

/*
 * 게시판 목록의 상태(페이지, 검색어)를 다루는 클라이언트 조각들.
 * - 페이지 이동/검색 후 목록 머리로 스크롤 (스펙 18)
 * - 상세의 "목록으로"가 마지막으로 본 목록 상태로 돌아가게 (스펙 24)
 */

let scrollOnNextChange = false;

/** 페이지네이션/검색이 바로 다음 목록 변경 때 목록 머리로 스크롤하도록 표시 */
export function markListScroll() {
  scrollOnNextChange = true;
}

const storageKey = (categorySlug: string) => `board:${categorySlug}:list`;

interface ListStateSyncProps {
  /** 스크롤 기준 요소 id */
  targetId: string;
  categorySlug: string;
  /** 현재 목록의 정규화된 URL (페이지/검색 상태가 바뀌면 값이 바뀜) */
  listHref: string;
}

export function ListStateSync({
  targetId,
  categorySlug,
  listHref,
}: ListStateSyncProps) {
  const first = useRef(true);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey(categorySlug), listHref);
    } catch {
      // 저장소를 쓸 수 없는 환경(사파리 개인 정보 보호 등)에서는 기본 목록으로 돌아간다.
    }
  }, [categorySlug, listHref]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    // 뒤로/앞으로 가기는 브라우저 스크롤 복원에 맡긴다.
    if (!scrollOnNextChange) return;
    scrollOnNextChange = false;
    const el = document.getElementById(targetId);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    // 목록 머리가 이미 화면 위쪽 절반에 보이면 그대로 둔다. 이동은 즉시(애니메이션 없음).
    if (top < 64 || top > window.innerHeight * 0.5) {
      el.scrollIntoView({ block: "start" });
    }
  }, [listHref, targetId]);

  return null;
}

const noopSubscribe = () => () => {};

function readStoredListHref(categorySlug: string): Route | null {
  try {
    const value = sessionStorage.getItem(storageKey(categorySlug));
    const base = `/board/${categorySlug}`;
    return value && (value === base || value.startsWith(`${base}?`))
      ? (value as Route)
      : null;
  } catch {
    return null;
  }
}

/** 상세 페이지의 "목록으로". 서버 렌더에서는 기본 목록, 하이드레이션 후 마지막 목록 상태로 바뀐다. */
export function BackToListLink({ categorySlug }: { categorySlug: string }) {
  const fallback = `/board/${categorySlug}` as Route;
  const href = useSyncExternalStore(
    noopSubscribe,
    () => readStoredListHref(categorySlug) ?? fallback,
    () => fallback,
  );

  return (
    <Link
      href={href}
      className="hit-area mb-6 inline-flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-brand-strong"
    >
      <ArrowLeft className="h-4 w-4" />
      목록으로
    </Link>
  );
}
