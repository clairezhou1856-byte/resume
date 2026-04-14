"use client";

import { useMemo, useState } from "react";
import { PITFALLS } from "@/data/pitfalls";

const MAX_PER_ITEM = 10;
const MAX_TOTAL = PITFALLS.length * MAX_PER_ITEM;

function bandForScore(total: number): {
  label: string;
  className: string;
  detail: string;
} {
  if (total >= 80) {
    return {
      label: "整体较健康",
      className:
        "border border-emerald-300/70 bg-emerald-50/90 text-emerald-950 ring-1 ring-gold/25",
      detail: "建议微调岗位关键词与叙事收尾，冲刺更高匹配度。"
    };
  }
  if (total >= 55) {
    return {
      label: "有提升空间",
      className:
        "border border-amber-300/80 bg-amber-50/95 text-amber-950 ring-1 ring-gold/30",
      detail: "优先改最低分 3 项，通常能明显提升约面率。"
    };
  }
  return {
    label: "需重点重构",
    className:
      "border border-rose-300/70 bg-rose-50/95 text-rose-950 ring-1 ring-gold/20",
    detail: ""
  };
}

export default function Page() {
  const [scores, setScores] = useState<Record<number, number>>(() => {
    const init: Record<number, number> = {};
    for (const p of PITFALLS) init[p.id] = 5;
    return init;
  });
  const [role, setRole] = useState("");
  const [pain, setPain] = useState("");
  const [copiedPlanId, setCopiedPlanId] = useState<number | null>(null);

  const total = useMemo(
    () => PITFALLS.reduce((sum, p) => sum + (scores[p.id] ?? 0), 0),
    [scores]
  );

  const band = useMemo(() => bandForScore(total), [total]);

  const lowestThree = useMemo(() => {
    return [...PITFALLS]
      .map((p) => ({ ...p, s: scores[p.id] ?? 0 }))
      .sort((a, b) => a.s - b.s)
      .slice(0, 3);
  }, [scores]);

  const dmSnippet = useMemo(() => {
    const lines = [
      "诊断",
      role.trim() ? `目标岗位：${role.trim()}` : "目标岗位：（请补充）",
      pain.trim() ? `简历痛点：${pain.trim()}` : "简历痛点：（请补充）",
      `自检总分：${total} / ${MAX_TOTAL}`,
      `优先改进项：${lowestThree.map((x) => `${x.id}.${x.title}`).join("、")}`
    ];
    return lines.join("\n");
  }, [lowestThree, pain, role, total]);

  function buildRepairPlanText(item: (typeof lowestThree)[number]) {
    return [
      `修复计划 - ${item.title}`,
      `当前分数：${item.s}/10`,
      `核心提示：${item.fixHint}`,
      ...item.fixSteps.map((step, idx) => `${idx + 1}. ${step}`)
    ].join("\n");
  }

  return (
    <div className="poster-bg px-3 py-8 sm:px-6 sm:py-12">
      <main className="mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-3xl border border-navy/10 bg-paper shadow-poster">
          {/* 顶栏金线 + 品牌 */}
          <div className="h-1.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light" />
          <header className="border-b border-navy/10 bg-white/80 px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7">
            <p className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-navy-muted sm:text-xs">
              星轨的工作手记
            </p>
            <div className="mt-4 flex flex-col items-center gap-2 text-center">
              <h1 className="font-display text-2xl font-bold tracking-wide text-navy sm:text-3xl">
                简历自检 10 大坑诊断卡
              </h1>
              <p className="max-w-xl text-xs leading-relaxed text-navy-muted sm:text-sm">
                （高管视角 · 可迁移至多数管理岗与专业岗简历）
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-navy-deep to-navy px-4 py-4 text-white shadow-inner sm:px-5 sm:py-5">
              <p className="text-center font-display text-base font-semibold leading-snug text-gold-light sm:text-lg">
                3 秒让 HR 扔掉的简历，你中了几条？
              </p>
              <p className="mt-2 text-center text-xs text-white/85 sm:text-sm">
                1 分钟自检 · 自动算分 · 锁定最低 3 项 · 一键复制私信话术
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/75 sm:text-xs">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5">
                  私信「诊断」可领个性化建议（限前 50 名/天）
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-[11px] text-navy-muted sm:text-xs">
              已帮助管理岗转赛道 / Z 世代拿大厂 offer
              <br />
              工具页为公开自检，具体案例以私信沟通为准
            </p>

            <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-center text-sm text-navy-muted sm:text-left">
                每项 1–10 分：
                <span className="font-medium text-navy">1 = 问题严重，10 = 表现优秀</span>。
                满分 {MAX_TOTAL} 分。
              </p>
              <div
                className={`flex shrink-0 flex-col items-center justify-center rounded-2xl px-4 py-2.5 text-center sm:min-w-[200px] ${band.className}`}
              >
                <span className="text-xs font-semibold">
                  {band.label}
                </span>
                <span className="mt-0.5 font-display text-xl font-bold tabular-nums text-navy">
                  {total}
                  <span className="text-sm font-normal text-navy-muted">/{MAX_TOTAL}</span>
                </span>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-navy-muted sm:text-left">
              {band.detail}
            </p>
          </header>

          <div className="space-y-4 bg-gradient-to-b from-white to-paper px-4 py-6 sm:px-8 sm:py-8">
            <div className="rounded-xl border border-navy/10 bg-navy/5 px-4 py-3 text-xs leading-relaxed text-navy-muted">
              打分说明：每一项都在描述“问题是否存在”。
              <span className="font-medium text-navy">
                如果问题很明显，打低分（1-3）；如果基本不存在，打高分（8-10）。
              </span>
              不确定时可先打 5 分。
            </div>
            {PITFALLS.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl border border-navy/8 bg-white/95 shadow-card ring-1 ring-gold/10"
              >
                <div className="border-l-4 border-gold pl-4 pr-4 py-4 sm:pl-5 sm:pr-5 sm:py-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-md bg-navy/90 px-1.5 font-mono text-xs font-bold text-gold-light">
                          {String(p.id).padStart(2, "0")}
                        </span>
                        <h2 className="text-base font-semibold text-navy">{p.title}</h2>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                        {p.description}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 sm:w-44 sm:items-end">
                      <label
                        className="text-[11px] font-medium text-navy-muted"
                        htmlFor={`score-${p.id}`}
                      >
                        自评分（1=问题严重，10=表现优秀）
                      </label>
                      <input
                        id={`score-${p.id}`}
                        type="range"
                        min={1}
                        max={10}
                        value={scores[p.id] ?? 5}
                        onChange={(e) =>
                          setScores((prev) => ({
                            ...prev,
                            [p.id]: Number(e.target.value)
                          }))
                        }
                        className="poster-range w-full sm:w-40"
                      />
                      <span className="text-right font-display text-lg font-bold tabular-nums text-navy">
                        {scores[p.id]}
                        <span className="text-xs font-normal text-navy-muted"> /10</span>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <section className="border-t border-navy/10 bg-white/90 px-4 py-6 sm:px-8">
            <div className="flex items-center gap-2">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
              <h3 className="whitespace-nowrap font-display text-base font-bold text-navy sm:text-lg">
                优先改进（示例）
              </h3>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
            </div>
            <p className="mt-2 text-center text-xs text-navy-muted">
              以下为最低分 3 项的局部修改建议，完整方案需结合目标岗位与原简历逐条优化
            </p>
            <ol className="mt-4 space-y-3 text-sm text-navy-muted">
              {lowestThree.map((p, i) => (
                <li
                  key={p.id}
                  className="rounded-xl border border-navy/8 bg-paper/80 px-4 py-3 ring-1 ring-gold/15"
                >
                  <span className="font-display text-gold-dark">{i + 1}.</span>{" "}
                  <span className="font-semibold text-navy">{p.title}</span>
                  <span className="text-navy-muted/80">（{scores[p.id]}/10）</span>
                  <p className="mt-1 text-xs text-navy-muted/90">
                    核心提示：{p.fixHint}
                  </p>
                  <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-navy-muted">
                    {p.fixSteps.map((step, idx) => (
                      <li key={`${p.id}-step-${idx}`}>
                        <span className="font-medium text-navy">{idx + 1}.</span> {step}
                      </li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(buildRepairPlanText(p));
                      setCopiedPlanId(p.id);
                      setTimeout(() => setCopiedPlanId((current) => (current === p.id ? null : current)), 1500);
                    }}
                    className="mt-3 rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-navy transition hover:bg-gold/10"
                  >
                    {copiedPlanId === p.id ? "已复制" : "复制本项修复计划"}
                  </button>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-navy/10 bg-gradient-to-b from-navy-deep to-navy px-4 py-7 text-white sm:px-8 sm:py-8">
            <div className="mx-auto max-w-xl text-center">
              <p className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-medium text-gold-light sm:text-xs">
                立即行动
              </p>
              <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                复制私信话术 · 备注岗位与痛点进行咨询
              </h3>
              <p className="mt-2 text-xs text-white/75 sm:text-sm">
                把得分最低的 3 项用 STAR + 数据重写；需要模板或1 轮意见可私信「诊断」。
              </p>
            </div>
            <div className="mx-auto mt-5 max-w-xl space-y-3">
              <input
                type="text"
                placeholder="目标岗位（选填）"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/95 px-3 py-2.5 text-sm text-navy outline-none ring-gold focus:ring-2"
              />
              <textarea
                placeholder="简历痛点一句话（选填）"
                value={pain}
                onChange={(e) => setPain(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-white/20 bg-white/95 px-3 py-2.5 text-sm text-navy outline-none ring-gold focus:ring-2"
              />
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-white/15 bg-navy-muted/40 p-4 text-xs leading-relaxed text-white/95 sm:text-sm">
                {dmSnippet}
              </pre>
              <button
                type="button"
                onClick={() => void navigator.clipboard.writeText(dmSnippet)}
                className="w-full rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-dark py-3.5 text-sm font-bold text-navy-deep shadow-lg shadow-black/25 transition hover:brightness-105 active:brightness-95"
              >
                复制私信话术
              </button>
            </div>
          </section>

          <footer className="border-t border-navy/10 bg-white/70 px-4 py-4 text-center text-[10px] leading-relaxed text-navy-muted/80 sm:px-8 sm:text-xs">
            仅供参考 · 文案可在{" "}
            <code className="rounded bg-navy/5 px-1 text-navy-muted">src/data/pitfalls.ts</code>{" "}
            修改 · 部署至 Vercel 即可对外使用
          </footer>
        </div>
      </main>
    </div>
  );
}
