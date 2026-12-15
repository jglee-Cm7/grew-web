"use client";

import type { Route } from "next";
import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { boardListHref } from "./href";
import { markListScroll } from "./list-state";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  categorySlug: string;
  /** 현재 검색어 (페이지를 옮겨도 유지) */
  query?: string;
}

// 보이는 크기는 그대로(36x36), 누를 수 있는 영역만 40x44로 (간격 4px까지만 넓혀 이웃과 겹치지 않게)
const buttonClass =
  "hit-area [--hit-w:40px] [--hit-h:44px] flex h-9 w-9 items-center justify-center rounded border border-gray-300 text-sm transition-colors hover:bg-gray-100";
const activeClass =
  "bg-brand-strong border-brand-strong text-white hover:bg-brand-deep";
const disabledClass = "pointer-events-none opacity-50";

/** 클릭 후 응답이 150ms보다 늦으면 아이콘/숫자 자리에 스피너를 보여 준다 (Link 자식에서만 동작) */
function LinkPending({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();
  return (
    <span
      data-pending={pending || undefined}
      className="relative inline-flex items-center justify-center"
    >
      <span className={pending ? "opacity-0 transition-opacity delay-150" : ""}>
        {children}
      </span>
      {pending && (
        <span
          className="absolute inset-0 grid animate-fade-in place-items-center"
          style={{ animationDelay: "150ms", animationDuration: "120ms" }}
          aria-hidden="true"
        >
          <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
        </span>
      )}
    </span>
  );
}

interface PageLinkProps {
  href: Route;
  disabled?: boolean;
  current?: boolean;
  label: string;
  children: ReactNode;
}

function PageLink({ href, disabled, current, label, children }: PageLinkProps) {
  // 비활성은 링크가 아니라서 Tab으로 가지 않고 Enter로 같은 페이지를 다시 요청하지 않는다.
  if (disabled) {
    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={label}
        className={cn(buttonClass, disabledClass)}
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      scroll={false}
      onClick={current ? undefined : markListScroll}
      className={cn(buttonClass, current && activeClass)}
      aria-label={label}
      aria-current={current ? "page" : undefined}
    >
      <LinkPending>{children}</LinkPending>
    </Link>
  );
}

// 페이지 번호 생성 (현재 페이지 기준 앞뒤 2개씩, 최대 5개)
function getPageNumbers(currentPage: number, totalPages: number) {
  const maxVisible = 5;
  let start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + maxVisible - 1);

  // 끝에서 시작점 조정
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  categorySlug,
  query,
}: PaginationProps) {
  const href = (page: number) =>
    boardListHref(categorySlug, { page, q: query });

  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <nav
      className="flex items-center justify-center gap-1"
      aria-label="페이지 네비게이션"
    >
      <PageLink href={href(1)} disabled={isFirstPage} label="처음 페이지">
        <ChevronsLeft className="h-4 w-4" />
      </PageLink>

      <PageLink
        href={href(currentPage - 1)}
        disabled={isFirstPage}
        label="이전 페이지"
      >
        <ChevronLeft className="h-4 w-4" />
      </PageLink>

      {getPageNumbers(currentPage, totalPages).map((page) => (
        <PageLink
          key={page}
          href={href(page)}
          current={page === currentPage}
          label={
            page === currentPage
              ? `${page}페이지, 현재 페이지`
              : `${page}페이지`
          }
        >
          {page}
        </PageLink>
      ))}

      <PageLink
        href={href(currentPage + 1)}
        disabled={isLastPage}
        label="다음 페이지"
      >
        <ChevronRight className="h-4 w-4" />
      </PageLink>

      <PageLink
        href={href(totalPages)}
        disabled={isLastPage}
        label="마지막 페이지"
      >
        <ChevronsRight className="h-4 w-4" />
      </PageLink>
    </nav>
  );
}
