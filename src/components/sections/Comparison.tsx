import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";

const rows = [
  {
    label: "목적",
    diary: "할 일을 기록",
    planner: "중요한 일을 실행",
  },
  {
    label: "사용 방식",
    diary: "자유롭게 적기",
    planner: "매트릭스로 분류",
  },
  {
    label: "결과",
    diary: "바쁜 하루의 기록",
    planner: "성과로 이어지는 하루",
  },
  {
    label: "집중 포인트",
    diary: "양(많이 적기)",
    planner: "질(무엇을 먼저)",
  },
];

export function Comparison() {
  return (
    <Section className="border-t border-zinc-200/80 bg-white" narrow>
      <FadeIn>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          일반 다이어리와의 차이
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-12 overflow-hidden rounded-2xl border border-zinc-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-stone-50">
                <th className="px-5 py-4 font-medium text-zinc-400" />
                <th className="px-5 py-4 font-medium text-zinc-500">
                  일반 다이어리
                </th>
                <th className="px-5 py-4 font-medium text-zinc-900">
                  아이젠하워 플래너
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={
                    i < rows.length - 1 ? "border-b border-zinc-100" : ""
                  }
                >
                  <td className="px-5 py-4 font-medium text-zinc-500">
                    {row.label}
                  </td>
                  <td className="px-5 py-4 text-zinc-600">{row.diary}</td>
                  <td className="px-5 py-4 font-medium text-zinc-900">
                    {row.planner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FadeIn>
    </Section>
  );
}
