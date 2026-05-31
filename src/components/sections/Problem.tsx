import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const items = [
  "하루 종일 바쁜데 남는 게 없다",
  "해야 할 일이 너무 많다",
  "급한 일에 치인다",
  "계획은 세우지만 실천이 어렵다",
  "우선순위를 정하기 어렵다",
];

export function Problem() {
  return (
    <Section className="border-t border-zinc-200/80 bg-white">
      <FadeIn>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          이런 경험 있지 않나요?
        </h2>
      </FadeIn>

      <ul className="mt-12 space-y-4">
        {items.map((item, i) => (
          <FadeIn key={item} delay={i * 0.06}>
            <li className="flex items-start gap-4 rounded-2xl border border-zinc-100 bg-stone-50/50 px-6 py-5 transition-colors hover:border-zinc-200">
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-[10px] text-zinc-500"
                aria-hidden
              >
                ✓
              </span>
              <span className="text-base text-zinc-700 md:text-lg">{item}</span>
            </li>
          </FadeIn>
        ))}
      </ul>
    </Section>
  );
}
