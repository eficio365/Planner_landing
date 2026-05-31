import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const steps = [
  {
    step: "01",
    title: "해야 할 일을 모두 적는다",
    desc: "머릿속에 있는 할 일을 빠짐없이 꺼내 플래너에 옮깁니다.",
  },
  {
    step: "02",
    title: "중요도와 긴급도로 분류한다",
    desc: "아이젠하워 매트릭스 4분면에 배치해 우선순위를 시각화합니다.",
  },
  {
    step: "03",
    title: "오늘의 핵심 목표를 선택한다",
    desc: "2사분면에서 오늘 반드시 해낼 한 가지를 정합니다.",
  },
  {
    step: "04",
    title: "하루를 리뷰한다",
    desc: "저녁에 실행 여부를 돌아보며 내일의 기준을 다듬습니다.",
  },
];

export function HowToUse() {
  return (
    <Section className="border-t border-zinc-200/80 bg-white">
      <FadeIn>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          사용 방법
        </h2>
        <p className="mt-4 text-zinc-600">네 단계로 우선순위 습관을 만듭니다.</p>
      </FadeIn>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {steps.map((s, i) => (
          <FadeIn key={s.step} delay={i * 0.08}>
            <article className="flex h-full flex-col rounded-2xl border border-zinc-100 p-6 md:p-8">
              <span className="font-serif text-3xl font-medium text-zinc-300">
                {s.step}
              </span>
              <h3 className="mt-4 text-lg font-medium text-zinc-900">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">
                {s.desc}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
