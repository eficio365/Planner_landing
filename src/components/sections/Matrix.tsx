import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const quadrants = [
  {
    id: "q1",
    label: "1사분면",
    title: "중요 + 긴급",
    desc: "지금 당장 처리",
    highlight: false,
  },
  {
    id: "q2",
    label: "2사분면",
    title: "중요 + 비긴급",
    desc: "성과를 만드는 영역",
    highlight: true,
  },
  {
    id: "q3",
    label: "3사분면",
    title: "긴급 + 비중요",
    desc: "위임하거나 최소화",
    highlight: false,
  },
  {
    id: "q4",
    label: "4사분면",
    title: "비긴급 + 비중요",
    desc: "과감히 줄이기",
    highlight: false,
  },
];

export function Matrix() {
  return (
    <Section className="border-t border-zinc-200/80 bg-white">
      <FadeIn>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
          Eisenhower Matrix
        </p>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          아이젠하워 매트릭스
        </h2>
        <p className="mt-4 max-w-lg text-base text-zinc-600">
          모든 할 일을 중요도와 긴급도로 나누면, 무엇에 집중해야 할지가
          선명해집니다.
        </p>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-14">
        <div className="relative mx-auto max-w-md">
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-zinc-200" />
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-zinc-200" />
          <div className="grid grid-cols-2 gap-px rounded-2xl border border-zinc-200 bg-zinc-200 overflow-hidden">
            {quadrants.map((q) => (
              <div
                key={q.id}
                className={`flex min-h-[140px] flex-col justify-between p-5 md:min-h-[160px] md:p-6 ${
                  q.highlight
                    ? "bg-blue-50 ring-2 ring-inset ring-blue-700/20"
                    : "bg-stone-50"
                }`}
              >
                <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-400">
                  {q.label}
                </span>
                <div>
                  <p
                    className={`font-medium ${
                      q.highlight ? "text-blue-900" : "text-zinc-900"
                    }`}
                  >
                    {q.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">{q.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute -left-8 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[10px] font-medium uppercase tracking-widest text-zinc-400 md:block">
            중요
          </div>
          <div className="pointer-events-none absolute -bottom-8 left-1/2 hidden -translate-x-1/2 text-[10px] font-medium uppercase tracking-widest text-zinc-400 md:block">
            긴급 →
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2} className="mt-14 text-center">
        <p className="mx-auto max-w-md font-serif text-xl font-medium leading-snug text-zinc-900 md:text-2xl">
          성과를 만드는 사람들은
          <br />
          <span className="text-blue-700">2사분면</span>에 시간을 투자합니다
        </p>
      </FadeIn>
    </Section>
  );
}
