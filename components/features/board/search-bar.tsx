"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search } from "lucide-react";
import { boardListHref, SEARCH_MAX_LENGTH } from "./href";
import { markListScroll } from "./list-state";

interface SearchBarProps {
  currentCategorySlug: string;
  /** URL의 현재 검색어. 뒤로/앞으로 가기 등으로 바뀌면 입력칸도 따라간다. */
  defaultQuery?: string;
}

export function SearchBar({
  currentCategorySlug,
  defaultQuery = "",
}: SearchBarProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(defaultQuery);
  const [syncedQuery, setSyncedQuery] = useState(defaultQuery);
  // URL의 검색어가 바뀌면 입력칸을 맞춘다(다시 마운트하지 않아 포커스가 유지됨).
  if (defaultQuery !== syncedQuery) {
    setSyncedQuery(defaultQuery);
    setSearchQuery(defaultQuery);
  }
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const url = boardListHref(currentCategorySlug, { q });
    // 이미 같은 목록이면 다시 요청하지 않는다(같은 검색어라도 2페이지 이상이면 1페이지로 이동).
    if (window.location.pathname + window.location.search === url) return;
    markListScroll();
    startTransition(() => {
      router.push(url, { scroll: false });
    });
  };

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      aria-label="게시글 검색"
      data-pending={isPending || undefined}
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end"
    >
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="검색어를 입력하세요"
          aria-label="검색어"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          maxLength={SEARCH_MAX_LENGTH}
          className="h-10 w-full rounded-md border border-gray-500 pr-10 pl-3 text-base placeholder:text-gray-500 focus:border-brand-strong focus:ring-1 focus:ring-brand-strong focus:outline-none sm:w-64 sm:text-sm"
        />
        <button
          type="submit"
          className="absolute top-0 right-0 flex h-10 w-10 items-center justify-center text-gray-500 transition-colors hover:text-brand-strong"
          aria-label={isPending ? "검색 중" : "검색"}
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </button>
      </div>
    </form>
  );
}
