import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

export function Insight() {
  return (
    <Section narrow>
      <FadeIn>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          왜 어떤 사람들은
          <br />
          늘 중요한 일을 해낼까요?
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-12 space-y-6 text-base leading-relaxed text-zinc-600 md:text-lg">
        <p>그들은 더 많은 시간을 가진 사람이 아닙니다.</p>
        <p>그들은 더 뛰어난 집중력을 가진 사람도 아닙니다.</p>
        <p className="text-zinc-500">단지</p>
      </FadeIn>

      <FadeIn delay={0.2} className="mt-4">
        <blockquote className="border-l-2 border-blue-700 pl-6 font-serif text-2xl font-medium leading-snug text-zinc-900 md:text-3xl">
          &ldquo;무엇이 중요한지
          <br />
          먼저 결정하는 습관&rdquo;
        </blockquote>
        <p className="mt-6 pl-6 text-sm text-zinc-500">을 가지고 있습니다.</p>
      </FadeIn>
    </Section>
  );
}
