import { FUNDING_URL } from "@/lib/constants";
import { CtaButton } from "@/components/ui/CtaButton";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

export function Hero() {
  return (
    <Section className="pt-36 pb-20 md:pt-44 md:pb-28">
      <FadeIn>
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-blue-700">
          우선순위 관리 플래너
        </p>
        <h1 className="max-w-2xl font-serif text-4xl font-medium leading-[1.15] tracking-tight text-zinc-900 md:text-5xl lg:text-[3.25rem]">
          하루 종일 바빴는데,
          <br />
          정작 중요한 일은 못 끝냈나요?
        </h1>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-10 max-w-xl space-y-5 text-base leading-relaxed text-zinc-600 md:text-lg">
        <p>
          메일, 카톡, 갑작스러운 요청들.
          <br />
          하루가 어떻게 지나갔는지도 모르겠는데
          <br className="hidden sm:block" />
          정작 내 목표를 위한 일은 뒤로 밀려 있습니다.
        </p>
        <p className="text-zinc-800">
          문제는 의지가 부족해서가 아닙니다.
          <br />
          <span className="font-medium text-zinc-900">
            무엇을 먼저 해야 하는지 결정하는 기준이 없기 때문입니다.
          </span>
        </p>
      </FadeIn>

      <FadeIn delay={0.2} className="mt-12">
        <CtaButton href={FUNDING_URL}>펀딩 바로가기</CtaButton>
      </FadeIn>
    </Section>
  );
}
