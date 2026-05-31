import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const before = [
  "바쁘지만 성취감 없음",
  "급한 일에 끌려다님",
  "계획만 세움",
  "우선순위 혼란",
];

const after = [
  "중요한 일부터 시작",
  "목표가 명확함",
  "집중력 향상",
  "성취감 증가",
];

export function BeforeAfter() {
  return (
    <Section>
      <FadeIn>
        <h2 className="text-center font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          Before / After
        </h2>
      </FadeIn>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <FadeIn delay={0.05}>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              Before
            </p>
            <ul className="mt-6 space-y-4">
              {before.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-zinc-600"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-2xl border border-blue-700/15 bg-blue-50/50 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700">
              After
            </p>
            <ul className="mt-6 space-y-4">
              {after.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-medium text-zinc-800"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
