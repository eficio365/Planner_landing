import { FUNDING_URL } from "@/lib/constants";
import { CtaButton } from "@/components/ui/CtaButton";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

export function Cta() {
  return (
    <Section id="cta" className="border-t border-zinc-200/80 pb-32">
      <FadeIn>
        <div className="rounded-3xl border border-zinc-200 bg-white px-8 py-16 text-center md:px-16 md:py-20">
          <p className="mx-auto max-w-lg font-serif text-2xl font-medium leading-snug text-zinc-900 md:text-3xl">
            결국 성과를 만드는 사람은
            <br />
            더 많은 일을 하는 사람이 아니라
            <br />
            <span className="text-blue-700">가장 중요한 일을 먼저 하는 사람</span>
            입니다.
          </p>

          <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-zinc-600">
            오늘도 급한 일에 끌려다닐 것인가,
            <br />
            아니면 중요한 일을 스스로 선택할 것인가.
          </p>

          <div className="mt-12 flex justify-center">
            <CtaButton href={FUNDING_URL}>펀딩 바로가기</CtaButton>
          </div>
        </div>
      </FadeIn>

      <footer className="mt-20 text-center text-xs text-zinc-400">
        © {new Date().getFullYear()} Eisenhower Planner. All rights reserved.
      </footer>
    </Section>
  );
}
