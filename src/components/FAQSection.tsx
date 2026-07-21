import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "Q. 광고문구 검수만 받을 수 있나요?",
      a: "가능합니다. 현재 사용 중인 광고, 상세페이지, 캡션 문구를 기준으로 위험 표현, 근거가 필요한 문구, 수정 이유와 대체 문구를 정리합니다."
    },
    {
      q: "Q. 이미 만든 인스타툰도 검수할 수 있나요?",
      a: "가능합니다. 기존 대본, 이미지 안의 문구, 캡션과 CTA를 함께 확인하고 필요한 부분만 수정 방향을 제안합니다."
    },
    {
      q: "Q. 인스타툰을 만들면 구매가 보장되나요?",
      a: "구매를 보장하지 않습니다. 고객이 멈추고, 공감하고, 신뢰하고, 행동하도록 구매 전환에 유리한 스토리 구조를 설계합니다."
    },
    {
      q: "Q. 법률 자문 서비스인가요?",
      a: "아닙니다. TRUSTA는 공개된 광고 기준을 바탕으로 문구 리스크를 점검하고 대체 문구를 제안하는 서비스입니다. 공식 법률 의견이 필요한 사안은 변호사 또는 전문기관의 별도 자문이 필요합니다."
    },
    {
      q: "Q. 매달 몇 개의 인스타툰을 제작할 수 있나요?",
      a: "브랜드 목표, 자료 준비 상태, 캐릭터와 디자인 난이도에 따라 월간 제작 수량을 정합니다. 월간 기획, 대본, 디자인, 문구 검수, 수정과 리포트를 묶어 운영합니다."
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all duration-250 shadow-xs"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-slate-50/50 transition cursor-pointer"
            >
              <span className="text-sm md:text-base font-black text-slate-900 pr-4">
                {faq.q}
              </span>
              <span className="shrink-0 text-slate-400">
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100">
                <p className="whitespace-pre-line">{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
