import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const features = [
  "CONCEPT — 매트릭스 철학과 사용 원칙",
  "HALF-YEAR / MONTHLY GOALS — 장기 목표 설계",
  "MONTHLY CALENDAR — 한 달 흐름 정리",
  "WEEKLY PLANNER — 주간 우선순위",
  "DAILY PAGE × 7 — 일별 매트릭스 실천",
];

export function Product() {
  return (
    <Section>
      <FadeIn>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          그래서 만들었습니다.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
          할 일을 적는 다이어리가 아닙니다.
          <br />
          <span className="font-medium text-zinc-900">
            중요한 일을 놓치지 않도록 돕는 우선순위 설계 도구입니다.
          </span>
        </p>
      </FadeIn>

      <FadeIn delay={0.15} className="mt-14">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm md:p-5">
          <Image
            src="/page_mockup.png"
            alt="아이젠하워 매트릭스 플래너 내지 구성 — 컨셉, 목표, 캘린더, 주간·일간 플래너"
            width={1200}
            height={800}
            className="h-auto w-full rounded-lg"
            priority
          />
        </div>
        <p className="mt-4 text-center text-xs text-zinc-400">
          컨셉부터 일간 플래너까지, 한 흐름으로 설계된 내지 구성
        </p>
      </FadeIn>

      <FadeIn delay={0.2} className="mt-12">
        <ul className="grid gap-3 sm:grid-cols-2">
          {features.map((f) => (
            <li
              key={f}
              className="rounded-xl border border-zinc-100 bg-white px-4 py-3.5 text-sm text-zinc-600"
            >
              {f}
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
