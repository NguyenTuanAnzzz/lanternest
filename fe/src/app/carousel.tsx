"use client";

import { useEffect, useRef, useState } from "react";

const WAIT = 4000; // thời gian đứng lại ở mỗi thẻ, tính bằng mili giây

type CarouselProps = {
  label: string;
  className: string;
  children: React.ReactNode;
};

/* Dải thẻ tự trượt sang thẻ kế tiếp, hết thì vòng lại. Rê chuột vào thì dừng, và vuốt được bằng tay.
   Các thẻ được in ra hai lần liền nhau. Trượt hết lượt đầu thì nhảy lùi đúng một lượt:
   hình trước và sau cú nhảy giống hệt nhau, nên mắt thấy dải thẻ chạy mãi. */
export function Carousel({ label, className, children }: CarouselProps) {
  const strip = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0); // tăng thêm 1 sau mỗi lần trượt, để đếm lại từ đầu

  function moveNext() {
    const box = strip.current;
    const secondRound = copy.current?.firstElementChild;
    if (!box || !(secondRound instanceof HTMLElement)) return;
    const [first, second] = box.children;
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;

    const step = second.offsetLeft - first.offsetLeft;
    const round = secondRound.offsetLeft - first.offsetLeft;
    const count = Math.round(round / step);
    let index = Math.round(box.scrollLeft / step);
    if (index >= count) index -= count;
    box.scrollTo({ left: index * step, behavior: "instant" });
    box.scrollTo({ left: (index + 1) * step, behavior: "smooth" });
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      const box = strip.current;
      if (box) {
        const { top, bottom } = box.getBoundingClientRect();
        const onScreen = !document.hidden && bottom > 0 && top < window.innerHeight;
        // Khách đang rê chuột vào thẻ, hoặc đang dùng phím Tab trong dải thẻ, thì chờ
        const reading =
          (window.matchMedia("(hover: hover)").matches && box.matches(":hover")) ||
          box.querySelector(":focus-visible") !== null;
        if (onScreen && !reading) moveNext();
      }
      setTurn((value) => value + 1);
    }, WAIT);
    return () => clearTimeout(timer);
  }, [turn]);

  // Lượt thẻ thứ hai chỉ để nhìn và bấm chuột, phím Tab bỏ qua để khỏi gặp mỗi thẻ hai lần
  useEffect(() => {
    copy.current?.querySelectorAll("a").forEach((link) => (link.tabIndex = -1));
  }, [children]);

  return (
    // Lề hai bên rộng 16px để viền phím Tab quanh thẻ không bị cắt
    <div
      ref={strip}
      role="group"
      aria-label={label}
      onTouchEnd={() => setTurn(turn + 1)}
      className={`reveal relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overflow-y-hidden px-4 [scrollbar-width:none] sm:gap-6 ${className}`}
    >
      {children}
      <div ref={copy} aria-hidden="true" className="contents">
        {children}
      </div>
    </div>
  );
}
