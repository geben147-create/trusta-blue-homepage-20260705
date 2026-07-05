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
      q: "Q. 꼭 여러 채널을 다 해야 하나요?",
      a: "아니요. 모든 채널을 똑같이 운영하지 않습니다. TRUSTA는 브랜드에 맞는 핵심 채널을 먼저 정하고, 보조 채널은 목적에 맞게 운영합니다. 중요한 건 많이 하는 것이 아니라, 채널별 역할을 나누는 것입니다."
    },
    {
      q: "Q. 우리 브랜드는 페이스북이 더 맞는 것 같은데요?",
      a: "그럴 수 있습니다. 페이스북이 핵심 채널이라면 페이스북을 중심으로 설계합니다. 다만 검색, 신뢰, 리타겟팅, 상담 전환을 위해 블로그·랜딩·챗봇 같은 보조 접점이 함께 필요할 수 있습니다."
    },
    {
      q: "Q. 일본어·중국어를 몰라도 되나요?",
      a: "네, 괜찮습니다. TRUSTA는 단순 번역이 아니라 국가별 표현 방식과 상담 흐름을 설계합니다. 대표님은 브랜드와 제품에 집중하시면 됩니다. 다만 최종 법률 판단이나 공식 번역 인증은 별도 전문가 검토가 필요할 수 있습니다."
    },
    {
      q: "Q. 법률 자문 서비스인가요?",
      a: "아니요. TRUSTA는 콘텐츠 리스크 점검과 안전한 대체 문구 제안 서비스입니다. 법적 판단이 필요한 사안은 변호사 또는 전문기관 자문을 권합니다."
    },
    {
      q: "Q. 이미 만든 콘텐츠도 검수할 수 있나요?",
      a: "네. 인스타, 상세페이지, 블로그, 광고 문구, 챗봇 답변까지 현재 쓰는 문구를 기준으로 위험 표현을 확인하고 대체 문구를 제안할 수 있습니다."
    },
    {
      q: "Q. 광고 집행도 가능한가요?",
      a: "핵심은 검증형 콘텐츠 전략과 운영입니다. 필요 시 해외 네트워크 연계를 통해 광고 집행, 매체 운영, 성과 분석까지 확장할 수 있습니다. 검증 없이 광고부터 시작하지는 않습니다."
    },
    {
      q: "Q. 매달 콘텐츠가 많아도 가능한가요?",
      a: "가능합니다. 오히려 콘텐츠가 많을수록 운영 구조가 필요합니다. 월 75개, 150개처럼 콘텐츠가 쌓일수록 채널별 역할, 검수 상태, 승인 여부, 발행 가능 여부를 나누어 관리해야 합니다."
    },
    {
      q: "Q. 계산기 결과가 실제 손실액인가요?",
      a: "아닙니다. 계산기는 리스크를 이해하기 위한 예측 도구입니다. 실제 손실, 과징금, 비용 절감액은 브랜드 상황, 광고비, 국가, 제품, 내부 운영 구조에 따라 달라질 수 있습니다."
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
