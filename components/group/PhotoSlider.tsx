"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

export type Slide = {
  src: string;
  alt: string;
  /** 사진 아래에 보이는 이름 */
  caption: string;
  /** contain: 제품 사진처럼 잘리면 안 되는 사진 (옅은 회색 바탕 위에 가운데) */
  fit?: "cover" | "contain";
  /** object-position */
  position?: string;
};

type Props = {
  slides: Slide[];
  /** 자동 넘김 간격 (ms). 0 이면 자동 넘김 없음 */
  interval?: number;
  label: string;
  /** 사진 아래 보조 문구 (사진이 한 장일 때) */
  note?: string;
  sizes?: string;
  className?: string;
  /** dark: 어두운 바탕 위(사진 이름 · 버튼을 밝게) */
  tone?: "light" | "dark";
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 사업부 사진 — 한 장씩 보여 주고 자동(4.5초, 대표 12/20 "넘어가는 시간 아주 약간만 줄이기") · 끌어서 · 버튼으로 넘긴다 (대표 12/19 "한 장만 보이게, 자동 또는 드래그로 넘어가게")
 * - 마우스를 올리거나, 키보드 초점이 있거나, 누르고 있거나, 화면에 30% 미만으로 보이거나, 정지 버튼을 누르면 멈춘다.
 * - 움직임 줄이기 설정이면 자동 넘김을 끈다. 끝에서 처음으로 돌아갈 때는 사진을 훑지 않고 바로 바꾼다.
 * - 서버 · 클라이언트 DOM 구조는 같게 유지한다(hydration 오류 방지).
 */
export function PhotoSlider({ slides, interval = 4500, label, note, sizes = "(min-width: 1024px) 58vw, 100vw", className, tone = "light" }: Props) {
  const dark = tone === "dark";
  const n = slides.length;
  const multi = n > 1;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [dx, setDx] = useState(0);
  /** 끝 ↔ 처음 이동은 애니메이션 없이 */
  const [jump, setJump] = useState(false);
  const drag = useRef<{ x: number; y: number; w: number; id: number; moved: boolean } | null>(null);
  const vp = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (k: number) => {
      const next = ((k % n) + n) % n;
      setJump(Math.abs(next - i) > 1);
      setI(next);
    },
    [n, i],
  );

  useEffect(() => {
    if (!jump) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setJump(false)));
    return () => cancelAnimationFrame(r);
  }, [jump]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.3), { threshold: [0, 0.3, 0.6] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = multi && interval > 0 && !reduce;
  const running = auto && !paused && !hover && !focus && !pressed && visible && dx === 0;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(i + 1), interval);
    return () => window.clearTimeout(t);
  }, [running, i, interval, go]);

  const endDrag = () => {
    drag.current = null;
    setPressed(false);
    setDx(0);
  };

  // 사진 밖에서 손을 떼도(가로로 움직이기 전이라 포인터를 잡기 전) 누름 상태가 남지 않게
  useEffect(() => {
    if (!pressed) return;
    const release = (e: PointerEvent) => {
      if (drag.current?.id === e.pointerId && !drag.current.moved) endDrag();
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [pressed]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!multi || (e.pointerType === "mouse" && e.button !== 0)) return;
    // 두 번째 손가락이 닿으면(확대 동작) 끌기를 취소하고 넘기지 않는다
    if (drag.current) {
      endDrag();
      return;
    }
    drag.current = { x: e.clientX, y: e.clientY, w: e.currentTarget.clientWidth, id: e.pointerId, moved: false };
    setPressed(true);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    let mx = e.clientX - d.x;
    if (!d.moved) {
      // 세로 스크롤은 그대로 두고, 가로로 움직일 때만 끌기 시작
      if (Math.abs(mx) < 6 || Math.abs(mx) < Math.abs(e.clientY - d.y)) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    // 양 끝에서 바깥쪽으로 끌면 덜 따라오게 (빈 바탕이 크게 보이지 않게)
    if ((i === 0 && mx > 0) || (i === n - 1 && mx < 0)) mx *= 0.3;
    setDx(mx);
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const r = d.moved ? (e.clientX - d.x) / d.w : 0;
    endDrag();
    if (r < -0.12) go(i + 1);
    else if (r > 0.12) go(i - 1);
  };
  /** 스크롤 · 터치 중단 등으로 취소되면 넘기지 않고 제자리로 */
  const onCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) endDrag();
  };

  const cur = slides[i];
  const btn = dark
    ? "grid size-9 place-items-center rounded-[4px] border border-white/35 text-white transition-colors hover:border-white"
    : "grid size-9 place-items-center rounded-[4px] border border-line-strong text-ink transition-colors hover:border-ink";

  return (
    <div
      className={cn("select-none", className)}
      role={multi ? "region" : undefined}
      aria-roledescription={multi ? "사진 넘김" : undefined}
      aria-label={label}
      data-slider=""
      // 마우스 올림만 멈춤 (휴대폰 터치 뒤 남는 hover 상태로 계속 멈춰 있지 않게)
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      // 키보드로 들어온 초점만 멈춤 (마우스로 재생 버튼을 누른 뒤에도 다시 움직이게)
      onFocus={(e) => setFocus((e.target as HTMLElement).matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
    >
      <div
        ref={vp}
        className={cn("relative aspect-[3/2] overflow-hidden rounded-[4px] bg-fog", multi && "cursor-grab touch-pan-y touch-pinch-zoom active:cursor-grabbing")}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onCancel}
      >
        <div
          className={cn(
            "flex h-full",
            dx === 0 && !jump && "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          )}
          style={{ transform: `translateX(calc(${-i * 100}% + ${dx}px))` }}
        >
          {slides.map((s, k) => (
            <div
              key={s.src}
              className={cn("relative h-full w-full shrink-0", s.fit === "contain" && "bg-mist")}
              role={multi ? "group" : undefined}
              aria-roledescription={multi ? "사진" : undefined}
              aria-label={multi ? `${k + 1} / ${n} · ${s.caption}` : undefined}
              aria-hidden={multi && k !== i ? true : undefined}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                draggable={false}
                sizes={sizes}
                loading={k === 0 ? "eager" : "lazy"}
                className={s.fit === "contain" ? "object-contain p-6 sm:p-8" : "object-cover"}
                style={s.position ? { objectPosition: s.position } : undefined}
              />
            </div>
          ))}
        </div>
        {auto && (
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/35">
            {/* 다음 사진까지 남은 시간 — 멈추면 처음으로 돌아가고, 다시 움직일 때 타이머와 함께 새로 시작 */}
            <span
              key={`${i}-${running ? "run" : "stop"}`}
              className="block h-full bg-white"
              style={running ? { animation: `slider-progress ${interval}ms linear forwards` } : { width: "0%" }}
            />
          </div>
        )}
      </div>
      <div className="mt-3.5 flex min-h-[2.25rem] flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className={cn("min-w-0 flex-1 break-keep text-[0.9375rem] font-semibold", dark ? "text-white/90" : "text-ink")} aria-live={multi && !running ? "polite" : "off"}>
          {cur.caption}
        </p>
        {multi ? (
          <div className="flex shrink-0 items-center gap-2">
            <span className={cn("mr-1 font-display text-sm tabular-nums", dark ? "text-white/60" : "text-muted")}>
              {pad(i + 1)} / {pad(n)}
            </span>
            {auto && (
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "자동 넘김 다시 시작" : "자동 넘김 멈춤"} className={btn}>
                {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
              </button>
            )}
            <button type="button" onClick={() => go(i - 1)} aria-label="이전 사진" className={btn}>
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="다음 사진" className={btn}>
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        ) : (
          note && <p className={cn("w-full text-sm sm:w-auto", dark ? "text-white/60" : "text-muted")}>{note}</p>
        )}
      </div>
    </div>
  );
}
