"use client";

import Image from "next/image";
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMinimalNav } from "@/components/layout/nav-theme";

const VIDEO_SRC = "/mainpage/brand-film.webm";
const YOUTUBE_URL = "https://www.youtube.com/watch?v=HYDR6OVdzZw";

type Status = "idle" | "loading" | "playing";

export function HeroSection() {
  const [status, setStatus] = useState<Status>("idle");
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  // 재생이 끝나 표지로 돌아올 때 재생 버튼으로 포커스를 돌려준다.
  const restoreFocus = useRef(false);
  // 재생 버튼으로 시작했을 때 영상으로 포커스를 옮긴다 (일시정지 뒤 다시 재생할 때는 옮기지 않는다).
  const focusVideo = useRef(false);

  const preloadVideo = () => {
    const video = videoRef.current;
    if (video && video.preload !== "auto") video.preload = "auto";
  };

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    setStatus("loading");
    focusVideo.current = true;
    video.preload = "auto";
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {
      video.muted = true;
      focusVideo.current = false;
      setStatus("idle");
    });
  };

  // 재생 중 ESC로 표지 상태로 돌아간다.
  useEffect(() => {
    if (status === "idle") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.muted = true;
      }
      restoreFocus.current = true;
      setStatus("idle");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [status]);

  // 콘텐츠 영역이 inert에서 풀린 뒤에 포커스를 옮긴다.
  useEffect(() => {
    if (status === "idle" && restoreFocus.current) {
      restoreFocus.current = false;
      playButtonRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  // 재생이 시작되면 재생 버튼이 inert가 되어 포커스를 잃으므로, 컨트롤이 붙은 영상으로 옮긴다.
  // 그래야 Tab이 영상 컨트롤로 이어지고 히어로 아래로 건너뛰지 않는다.
  useEffect(() => {
    if (status === "playing" && focusVideo.current) {
      focusVideo.current = false;
      videoRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  // 화면 밖으로 스크롤하면 일시정지한다.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (video && entry && !video.paused && entry.intersectionRatio < 0.25) {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const isPlaying = status === "playing";

  // 영상이 화면을 덮고 있는 동안(재생 중이든 일시정지든) 내비의 로고와 메뉴를 숨긴다.
  // 영상 프레임 위의 흰 글자는 밝은 장면에서 보이지 않기 때문이다. ESC나 종료로 표지로 돌아오면 풀린다.
  // (인라인 재생은 1024px 이상만 있다)
  useMinimalNav(isPlaying);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col items-center justify-center"
    >
      {/* Video Background/Container */}
      <div className="absolute inset-0 z-0">
        {/* 표지: 재생 전에는 영상 대신 보인다 (예전 영상 요소의 0.7 불투명도 그대로) */}
        <Image
          src="/church-poster.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out-strong ${isPlaying ? "opacity-100" : "opacity-0"}`}
          preload="none"
          onPlaying={() => setStatus("playing")}
          onEnded={() => {
            restoreFocus.current = true;
            setStatus("idle");
          }}
          playsInline
          muted={status === "idle"}
          loop={false}
          controls={isPlaying}
        >
          <source src={VIDEO_SRC} type="video/webm" />
        </video>
        {/* Overlay to darken the thumbnail */}
        <div
          className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-300 ease-out-strong ${isPlaying ? "opacity-0" : "opacity-40"}`}
        ></div>
        {/* 투명 내비의 흰 글자가 넓은 화면(2560px 등)에서도 4.5:1 이상이 되도록 상단 96px만 조금 더 어둡게 한다 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 hidden h-24 bg-linear-to-b from-black/10 via-black/10 via-45% to-transparent transition-opacity duration-300 ease-out-strong md:block ${isPlaying ? "opacity-0" : "opacity-100"}`}
        />
      </div>

      {/* Content Container */}
      <div
        inert={isPlaying}
        className={`z-20 flex flex-col items-center justify-center transition-opacity duration-300 ease-out-strong ${isPlaying ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        {/* Play Button */}
        <div className="animate-enter-up">
          {/* Desktop: Video Play Button */}
          <button
            ref={playButtonRef}
            type="button"
            aria-label="그루 소개 영상 재생"
            onClick={handlePlayClick}
            onPointerEnter={preloadVideo}
            className="mb-6 hidden h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white transition-transform duration-200 ease-out-strong hover:scale-105 active:scale-95 motion-reduce:transition-none lg:flex"
          >
            {status === "loading" ? (
              <Loader2
                className="h-8 w-8 animate-spin text-gray-800 [animation-duration:700ms]"
                aria-hidden="true"
              />
            ) : (
              <svg
                className="h-8 w-8 text-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          {/* Mobile: YouTube Link Button */}
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="그루 소개 영상 보기 (유튜브, 새 창)"
            className="mb-6 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white transition-transform duration-200 ease-out-strong hover:scale-105 active:scale-95 motion-reduce:transition-none lg:hidden"
          >
            <svg
              className="h-8 w-8 text-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </a>
        </div>
        <div className="animate-enter-up [animation-delay:60ms]">
          {/* 사진의 밝은 부분 위에서도 흰 글자가 4.5:1 이상이 되도록 글자 뒤만 옅게 어둡게 한다 (사진 전체는 그대로) */}
          <div className="relative isolate mb-8 text-sm text-white before:pointer-events-none before:absolute before:-inset-x-6 before:-inset-y-3 before:-z-10 before:bg-[radial-gradient(closest-side,rgb(0_0_0/0.3)_60%,transparent)]">
            영상보기
          </div>
        </div>

        {/* Logo */}
        <div className="animate-enter-up [animation-delay:120ms]">
          <h1>
            <Image
              src={"/logo/logo-white-all.svg"}
              alt="그루 Grew, Church Planting for Cities"
              width={350}
              height={120}
              sizes="(min-width: 640px) 350px, 240px"
              preload
              // 모바일에서는 화면 폭을 꽉 채우지 않게 240px, 640px 이상은 기존 350px
              className="h-auto w-60 sm:w-[350px]"
            />
          </h1>
        </div>
      </div>
    </section>
  );
}
