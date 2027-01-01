"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { DIAGNOSIS, PILLARS } from "@/data/operating";
import { DIVISIONS } from "@/data/ecosystem";
import { saveDiagnosis, track } from "@/lib/track";

const MAX_PER_PILLAR = 4;

function evaluate(answers: number[]) {
  return PILLARS.map((p, order) => ({
    ...p,
    order,
    score: DIAGNOSIS.reduce((sum, item, i) => (item.pillar === p.id ? sum + (answers[i] ?? 0) : sum), 0),
  })).sort((a, b) => a.score - b.score || a.order - b.order);
}

export function Diagnosis() {
  const router = useRouter();
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const done = step >= DIAGNOSIS.length;

  // Chuyển câu thì đưa tiêu điểm về câu hỏi mới, để người dùng bàn phím và trình đọc màn hình theo kịp.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const choose = (score: number) => {
    moved.current = true;
    const next = [...answers];
    next[step] = score;
    setAnswers(next);
    if (step + 1 === DIAGNOSIS.length) {
      track("diagnosis_complete", { total: next.reduce((a, b) => a + b, 0) });
    }
    setStep(step + 1);
  };

  if (!done) {
    const item = DIAGNOSIS[step];
    return (
      <div className="rounded-2xl border border-[#E2E4E9] bg-white p-5 sm:p-9">
        <div className="flex items-center justify-between text-sm font-semibold text-[#555B66]">
          <span>
            Câu {step + 1} / {DIAGNOSIS.length}
          </span>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="-my-2 inline-flex items-center gap-1.5 py-2 font-bold text-[#0057FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              Câu trước
            </button>
          )}
        </div>
        <div
          role="progressbar"
          aria-label="Tiến độ"
          aria-valuemin={0}
          aria-valuemax={DIAGNOSIS.length}
          aria-valuenow={step}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E9EBF0]"
        >
          <div
            className="h-full rounded-full bg-[#0057FF] transition-[width] duration-300"
            style={{ width: `${(step / DIAGNOSIS.length) * 100}%` }}
          />
        </div>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 font-display text-2xl font-extrabold leading-snug text-[#111317] outline-none sm:text-3xl"
        >
          {item.q}
        </h2>
        <div className="mt-6 space-y-3">
          {item.options.map((label, score) => (
            <button
              key={label}
              type="button"
              onClick={() => choose(score)}
              aria-pressed={answers[step] === score}
              className={`flex w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left text-base font-semibold transition-colors ${
                answers[step] === score
                  ? "border-[#0057FF] bg-[#EEF4FF] text-[#0057FF]"
                  : "border-[#D8DBE2] text-[#111317] hover:border-[#0057FF] hover:bg-[#F8FAFF]"
              }`}
            >
              {label}
              <ArrowRight className="h-4 w-4 shrink-0 text-[#0057FF]" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const ranked = evaluate(answers);
  const total = ranked.reduce((sum, p) => sum + p.score, 0);
  const first = ranked[0];
  const strong = first.score >= 3;
  const suggested = DIVISIONS.filter((d) => first.divisions.includes(d.slug));

  const summary = [
    `Kết quả chẩn đoán trên latio.com.vn: ${total}/${DIAGNOSIS.length * 2} điểm.`,
    `Điểm từng phần: ${PILLARS.map((p) => `${p.name} ${ranked.find((r) => r.id === p.id)?.score}/${MAX_PER_PILLAR}`).join(", ")}.`,
    `Phần cần làm trước: ${first.name}.`,
    "",
    ...DIAGNOSIS.map((d, i) => `- ${d.q} ${d.options[answers[i]]}.`),
  ].join("\n");

  const sendToLatio = () => {
    saveDiagnosis({ summary, divisions: first.divisions });
    router.push("/lien-he");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#111317] p-6 text-white sm:p-9">
        <p className="text-sm font-semibold text-neutral-300">
          Kết quả: {total} / {DIAGNOSIS.length * 2} điểm
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 font-display text-3xl font-extrabold leading-tight outline-none sm:text-4xl"
        >
          {strong ? "Nền tảng đã chắc, giờ là lúc mở rộng" : `Làm phần ${first.name} trước`}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-300">
          {strong
            ? `Bốn phần đều ổn. Phần thấp điểm hơn là ${first.name}, có thể tối ưu thêm trước khi tăng ngân sách.`
            : first.weak}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-[#E2E4E9] bg-white p-6 sm:p-7 lg:col-span-2">
          <h3 className="font-display text-lg font-extrabold text-[#111317]">Bốn phần của doanh nghiệp</h3>
          <ul className="mt-5 space-y-5">
            {PILLARS.map((p) => {
              const score = ranked.find((r) => r.id === p.id)?.score ?? 0;
              const isFirst = p.id === first.id;
              return (
                <li key={p.id}>
                  <div className="flex justify-between text-sm font-bold text-[#111317]">
                    <span>{p.name}</span>
                    <span>
                      {score}/{MAX_PER_PILLAR}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E9EBF0]">
                    <div
                      className={`h-full rounded-full ${isFirst ? "bg-[#0057FF]" : "bg-[#9DB2D6]"}`}
                      style={{ width: `${(score / MAX_PER_PILLAR) * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#E2E4E9] bg-white p-6 sm:p-7 lg:col-span-3">
          <h3 className="font-display text-lg font-extrabold text-[#111317]">Ba việc tự làm được trong tuần này</h3>
          <ol className="mt-5 space-y-4">
            {first.actions.map((a, i) => (
              <li key={a} className="flex gap-3.5 text-base leading-relaxed text-[#374151]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#0057FF]">
                  {i + 1}
                </span>
                {a}
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-[#F0F1F4] pt-5 text-sm leading-relaxed text-[#555B66]">
            Cần người làm cùng? Mảng phụ trách phần này là{" "}
            {suggested.map((d, i) => (
              <React.Fragment key={d.slug}>
                {i > 0 && " và "}
                <Link href={`/he-sinh-thai/${d.slug}`} className="font-bold text-[#0057FF] hover:underline">
                  {d.name}
                </Link>
              </React.Fragment>
            ))}
            .
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={sendToLatio}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-6 py-4 text-sm font-bold text-white hover:bg-[#1D6BFF]"
        >
          Gửi kết quả cho LATIO để nhận góp ý
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers([]);
            setStep(0);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4D7DF] bg-white px-6 py-4 text-sm font-bold text-[#111317] hover:border-[#111317]"
        >
          <RotateCcw className="h-4 w-4" />
          Làm lại
        </button>
      </div>
      <p className="text-sm leading-relaxed text-[#6B7280]">
        Bài này giúp bạn tự nhìn lại nhanh, không thay cho khảo sát số liệu thực tế. Câu trả lời chỉ
        nằm trên trình duyệt của bạn cho đến khi bạn chủ động gửi.
      </p>
    </div>
  );
}
