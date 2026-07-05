import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  ShieldAlert, 
  MessageSquare, 
  Globe, 
  Settings, 
  Play, 
  ChevronRight, 
  Workflow, 
  Menu,
  Check,
  Zap,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Mail,
  TrendingUp,
  Coins,
  ShieldCheck,
  Percent,
  TrendingDown,
  Building2,
  Shield,
  Layers,
  Award
} from 'lucide-react';
import DeliverablesShowcase from './components/DeliverablesShowcase';
import DiagnosticForm from './components/DiagnosticForm';
import SurchargeCalculator from './components/SurchargeCalculator';
import SuspensionLossCalculator from './components/SuspensionLossCalculator';
import CostSavingsCalculator from './components/CostSavingsCalculator';
import FAQSection from './components/FAQSection';
import CopyComparison from './components/CopyComparison';
import { 
  EscalationPipeline, 
  TimelineComparison, 
  LogicOSDiagram, 
  ChatbotFlow, 
  InfiniteLoopProcess,
  MultiChannelLogicRoadmap
} from './components/Flowcharts';
import ContentCalendarDashboard from './components/ContentCalendarDashboard';
import CustomerBenefits from './components/CustomerBenefits';
import { CampaignEvidence } from './components/CampaignEvidence';
import { MbaCertificate } from './components/MbaCertificate';

export default function App() {
  const [activeMenu, setActiveMenu] = useState<boolean>(false);
  const [activeAccRiskMonth, setActiveAccRiskMonth] = useState<number>(6); // Default 6 months

  // Smooth scroll to element
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveMenu(false);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen text-slate-900 font-sans antialiased selection:bg-slate-900 selection:text-white">
      
      {/* Sticky Premium Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="text-2xl font-black tracking-[0.16em] text-slate-950 font-serif cursor-pointer hover:opacity-85 select-none"
            >
              TRUSTA
            </span>
          </div>
          
          {/* Header Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-bold text-slate-600">
            <button onClick={() => scrollToSection('surcharge-calc')} className="hover:text-slate-950 transition cursor-pointer">과징금 계산기</button>
            <button onClick={() => scrollToSection('loss-calc')} className="hover:text-slate-950 transition cursor-pointer">영업정지 계산기</button>
            <button onClick={() => scrollToSection('savings-calc')} className="hover:text-slate-950 transition cursor-pointer">운영비 계산기</button>
            <button onClick={() => scrollToSection('process-loop')} className="hover:text-slate-950 transition cursor-pointer">운영 프로세스</button>
            <button onClick={() => scrollToSection('showcase')} className="hover:text-slate-950 transition cursor-pointer">기획 산출물</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-slate-950 transition cursor-pointer">FAQ</button>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="hidden lg:inline-block text-[10px] font-black tracking-widest text-slate-500 uppercase px-3 py-1 border border-slate-200 rounded-full bg-white shadow-xs">
              GLOBAL K-BEAUTY COMPLIANCE OS
            </span>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white rounded-full text-xs font-black tracking-tight transition flex items-center gap-1.5 cursor-pointer"
            >
              무료 리스크 진단 신청
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="sm:hidden">
            <button 
              onClick={() => setActiveMenu(!activeMenu)} 
              className="text-slate-800 focus:outline-none p-1.5 border border-slate-200 rounded-xl bg-white shadow-xs"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {activeMenu && (
          <div className="sm:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 shadow-lg">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              GLOBAL K-BEAUTY COMPLIANCE OS
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-600">
              <button onClick={() => scrollToSection('surcharge-calc')} className="text-left py-2 hover:text-slate-950">과징금 계산기</button>
              <button onClick={() => scrollToSection('loss-calc')} className="text-left py-2 hover:text-slate-950">영업정지 계산기</button>
              <button onClick={() => scrollToSection('savings-calc')} className="text-left py-2 hover:text-slate-950">운영비 계산기</button>
              <button onClick={() => scrollToSection('showcase')} className="text-left py-2 hover:text-slate-950">기획 산출물</button>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full text-center py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5"
            >
              <span>무료 리스크 진단 신청</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </header>

      {/* 01. Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-white via-[#FAFBFD] to-white border-b border-slate-200/50">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(10,88,255,0.04),transparent_50%)]"></div>
        <div className="absolute top-[20%] left-[5%] -z-10 w-96 h-96 bg-blue-100/10 rounded-full blur-3xl animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-slate-200 bg-white rounded-full text-[11px] font-black text-slate-800 shadow-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0a58ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0a58ff]"></span>
            </span>
            <span>K-뷰티 글로벌 문구 검수 전략팀</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight leading-[1.12] text-slate-950">
              K-뷰티 해외 진출 전,<br />
              <span className="text-[#0a58ff]">문구부터 검수하세요.</span>
            </h1>
            
            <p className="max-w-xl mx-auto text-sm md:text-base text-slate-500 font-medium leading-relaxed font-sans pt-2">
              해외 시장은 이미 열렸습니다.<br />
              문제는 제품이 아니라, 나라마다 다르게 해석되는 <strong className="text-slate-800 font-black">한 줄의 표현</strong>입니다.
            </p>
          </div>

          {/* Danger words display card */}
          <div className="max-w-md mx-auto p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-4 text-left">
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              한국에서는 익숙한 문구도 일본에서는 과징금으로, 중국에서는 계정 제한으로, 미국에서는 의약품 주장으로 볼 수 있습니다.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-black">
              <div className="p-2.5 bg-rose-50/50 text-rose-600 rounded-lg border border-rose-100/50">“피부재생”</div>
              <div className="p-2.5 bg-rose-50/50 text-rose-600 rounded-lg border border-rose-100/50">“염증완화”</div>
              <div className="p-2.5 bg-rose-50/50 text-rose-600 rounded-lg border border-rose-100/50">“여드름 개선”</div>
            </div>
            <p className="text-[11px] text-slate-500 text-center font-bold">
              익숙해서 더 위험한 표현들, 발행 전에 먼저 점검하세요.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-slate-950 hover:bg-slate-800 text-white rounded-full text-xs md:text-sm font-black flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
            >
              무료 리스크 진단 신청
            </button>
            <button
              onClick={() => scrollToSection('surcharge-calc')}
              className="px-6 py-4 bg-white hover:bg-slate-50 text-slate-600 border border-slate-250 rounded-full text-xs md:text-sm font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              과징금 리스크 산출하기
            </button>
          </div>

          <div className="text-center">
            <span className="text-[10px] text-slate-400 font-bold block">
              ※ 현재 쓰는 문구 그대로 가져오시면 됩니다.
            </span>
          </div>
        </div>
      </section>

      {/* 02. 숫자로 보는 문구 리스크 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              실태 보도자료 분석
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              문구 한 줄이 왜 위험한지,<br className="sm:hidden" /> 숫자로 확인해 보세요.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Stats Card 1 */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100/80 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-rose-500">화장품 부당광고 적발 추이</span>
                <div className="text-3xl md:text-4xl font-serif font-black text-slate-950">
                  총 <span className="text-rose-500">12,617건</span> 적발
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  화장품 부당광고, 2021년부터 2025년 9월까지 12,617건 적발.<br />
                  그중 <strong className="text-slate-800">의약품 오인 표현이 8,727건</strong>입니다. 피부재생, 염증완화, 여드름 개선처럼 의약품 효능을 암시한 표현이 가장 많이 문제 됐습니다.
                </p>
              </div>
              <span className="text-[9px] text-slate-400 font-medium block">출처 표기: 식약처 제출자료 기반 보도자료</span>
            </div>

            {/* Stats Card 2 */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100/80 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0a58ff]">업무정지 행정처분 기준</span>
                <div className="text-3xl md:text-4xl font-serif font-black text-slate-950">
                  업무정지 <span className="text-[#0a58ff]">3개월</span> 리스크
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  의약품 오인 표시·광고의 주요 예시는 피부재생, 세포재생, 아토피, 여드름, 항균, 항염 등입니다. 해당 품목 광고업무정지 3개월, 표시의 경우 판매업무정지 3개월 기준이 안내된 사례도 있습니다.
                </p>
              </div>
              <span className="text-[9px] text-slate-400 font-medium block">출처 표기: 대한화장품협회 안내자료</span>
            </div>

            {/* Stats Card 3 */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100/80 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-rose-500">일본 약기법 (PMD Act) 위반 제재</span>
                <div className="text-3xl md:text-4xl font-serif font-black text-slate-950">
                  과징금 <span className="text-rose-500">4.5%</span> 부과 대상
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  일본 약기법은 의약품만이 아니라 의약부외품, 화장품, 의료기기 등까지 포함합니다. 일본 PMD Act Article 66은 의약품, 의약부외품, 화장품 등에 대해 허위·과장된 효능·효과 표현을 금지합니다.
                </p>
              </div>
              <span className="text-[9px] text-slate-400 font-medium block">출처 표기: Japanese Law Translation</span>
            </div>

            {/* Stats Card 4 */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100/80 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0a58ff]">일본 PMDA 승인 규정</span>
                <div className="text-3xl md:text-4xl font-serif font-black text-slate-950">
                  의약부외품 <span className="text-[#0a58ff]">심사 승인</span> 대상
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  일본에서는 화장품 판매 자체가 항상 승인 신청 대상은 아니지만, 화장품 기준을 따라야 합니다. 활성 성분이 들어간 제품은 보통 의약부외품으로 분류되어 마케팅 승인 절차가 필요할 수 있습니다.
                </p>
              </div>
              <span className="text-[9px] text-slate-400 font-medium block">출처 표기: PMDA FAQ</span>
            </div>
          </div>

          <div className="mt-8 text-center bg-slate-900 text-white py-4.5 px-6 rounded-2xl">
            <p className="text-xs md:text-sm font-black tracking-tight font-sans">
              “광고가 멈추면, 노출도 멈추고 문의도 멈추고 매출 기회도 함께 멈춥니다.”
            </p>
          </div>
        </div>
      </section>

      {/* 03. 해외 규제 과징금 계산기 */}
      <section id="surcharge-calc" className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              해외 규제 과징금 계산기
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              표현 하나가 매출 기준<br /> 과징금으로 번질 수 있습니다.
            </h2>
          </div>
          <SurchargeCalculator />
        </div>
      </section>

      {/* 04. 진짜 문제는 “해외 진출”이 아닙니다 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5 text-left">
              <span className="text-[10px] font-black tracking-widest text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-3 py-1 inline-block uppercase">
                본질 파악
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950 leading-tight">
                진짜 문제는 “해외 진출”이<br className="hidden md:block" /> 아닙니다.
              </h2>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-sans">
                해외 진출 자체가 어려운 게 아닙니다. 진짜 문제는 어떤 문구로 말하느냐입니다. 많은 K-뷰티 브랜드가 제품력은 갖추고도 표현 기준에서 막힙니다.
              </p>
              <div className="pt-2">
                <span className="text-xs font-black text-slate-800 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-150">
                  이건 번역의 문제가 아닙니다. 기준의 문제입니다.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">나라별·채널별 상이한 법률 규제망</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {[
                  { title: "한국", desc: "화장품 표시광고 기준" },
                  { title: "일본", desc: "약기법 (PMD Act)" },
                  { title: "미국", desc: "FDA 표현 기준" },
                  { title: "중국", desc: "광고·플랫폼 규제" },
                  { title: "EU", desc: "그린클레임 규제" },
                  { title: "글로벌 플랫폼", desc: "인스타그램·페이스북·틱톡·샤오홍슈 정책" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between font-sans">
                    <span className="font-bold text-slate-800">{item.title}</span>
                    <span className="text-slate-400 font-semibold">{item.desc}</span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 text-center leading-normal">
                나라가 바뀌면 기준이 바뀌고, 플랫폼이 바뀌면 또 한 번 바뀝니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05. 문구 하나가 손실이 되기까지 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              위험의 연쇄 전이
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              문구 하나가 손실이 되기까지
            </h2>
          </div>
          <EscalationPipeline />
          <p className="text-center text-xs text-slate-500 font-bold">
            “혹시, 지금 우리 브랜드 이야기 아닌가요?”
          </p>
        </div>
      </section>

      {/* 06. 광고·영업정지 손실 계산기 */}
      <section id="loss-calc" className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 inline-block uppercase">
              광고·영업정지 손실 계산기
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              광고 중단이 가져오는 가상 손실 시뮬레이션
            </h2>
          </div>
          <SuspensionLossCalculator />
        </div>
      </section>

      {/* 07. 해외에서 성공한 브랜드는 표현부터 다르게 봅니다 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
            성공 가이드라인
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
            해외에서 성공한 브랜드는<br /> 표현부터 다르게 봅니다.
          </h2>
          <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-3xl text-left space-y-4 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
            <p>
              해외 진출에 성공한 K-뷰티 브랜드의 공개 기록을 보면, 핵심은 단순히 “많이 팔았다”가 아닙니다.
            </p>
            <p>
              제품을 현지 시장에 맞게 바꾸고, 소비자가 이해하는 표현으로 바꾸고, 위험한 클레임은 조정했습니다. 해외에서는 한 단어가 제품 분류와 광고 심사 결과를 바꿀 수 있습니다.
            </p>
            <p className="font-bold text-slate-800">
              화려한 표현보다 중요한 건, 현지 기준에 맞는 표현입니다.
            </p>
            <div className="pt-2 border-t border-slate-150 text-[11px] text-slate-400">
              ※ TRUSTA는 성과를 보장하지 않습니다. 대신 해외 발행 전, 위험한 문구를 먼저 발견하고 안전한 대체 문구로 바꾸는 구조를 만듭니다.
            </div>
          </div>
        </div>
      </section>

      {/* 08. 진짜 위험은 매일 쌓입니다 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-5 text-left">
              <span className="text-[10px] font-black tracking-widest text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 inline-block uppercase">
                누적 위협 경고
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
                진짜 위험은 매일 쌓입니다.
              </h2>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-sans">
                한 번의 실수라면 고치면 됩니다. 하지만 브랜드 콘텐츠는 한 번으로 끝나지 않습니다.<br /><br />
                인스타 카드뉴스, 릴스, 스레드, 페이스북 광고, 블로그, X, 상세페이지, 랜딩페이지, 챗봇 답변, 상담 스크립트...
              </p>

              <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl space-y-2 text-xs">
                <p className="font-bold text-rose-700">콘텐츠 양에 따른 월간 문구 발생 규모:</p>
                <p className="text-slate-600 font-sans">• 월 15개 콘텐츠를 5개 플랫폼에 올릴 시 = <strong className="text-slate-950">월 75개</strong></p>
                <p className="text-slate-600 font-sans">• 하루 2개씩 운영 × 5개 플랫폼 = <strong className="text-slate-950">월 150개</strong></p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">위험 누적 시뮬레이터 (기간 설정)</p>
              
              <div className="flex gap-2">
                {[1, 6, 12].map((m) => (
                  <button
                    key={m}
                    onClick={() => setActiveAccRiskMonth(m)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      activeAccRiskMonth === m 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {m}개월 누적
                  </button>
                ))}
              </div>

              <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">예상 미검수 위험 표현 개수</span>
                <div className="text-4xl font-serif font-black text-rose-600 font-sans">
                  {activeAccRiskMonth === 1 ? '75개 ~ 150개' : activeAccRiskMonth === 6 ? '450개 ~ 900개' : '900개 ~ 1,800개'}
                </div>
                <p className="text-slate-500 leading-relaxed font-sans">
                  처음엔 문제가 없어 보여도, 검토되지 않은 표현은 매달 쌓입니다. {activeAccRiskMonth === 1 ? '이번 달 75개.' : activeAccRiskMonth === 6 ? '다음 달 150개. 6개월이면 수백 개.' : '1년이면 수천 개의 표현이 됩니다.'}
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-rose-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${activeAccRiskMonth === 1 ? '10%' : activeAccRiskMonth === 6 ? '50%' : '100%'}` }}
                  ></div>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 leading-normal">
                문구 리스크는 한 번 터지는 폭탄이 아니라, 조용히 쌓이다가 한 번에 터지는 운영 리스크입니다. 그래서 TRUSTA는 콘텐츠를 만들기 전에, 그리고 발행하기 전에, 위험 표현을 먼저 걸러냅니다.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 09. 검토하지 않으면 위험하고, 매번 맡기면 비용이 커집니다 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              딜레마 해결
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950 leading-tight">
              검토하지 않으면 위험하고,<br className="sm:hidden" /> 매번 맡기면 비용이 커집니다.
            </h2>
          </div>

          <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl space-y-6 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
            <p>
              대표님과 마케터가 매일 일본 약기법, 중국 광고법, 미국 FDA 표현 기준, 플랫폼 광고 정책을 확인할 수는 없습니다.
            </p>
            <p>
              그렇다고 매번 전문가에게 맡기면 운영비가 커집니다. 한 달 콘텐츠가 75개만 되어도 건별 검토 비용은 빠르게 늘어납니다. 검토하지 않으면 위험하고, 매번 맡기면 비용이 커집니다. 이 딜레마 때문에 해외 진출은 자꾸 미뤄지고, 콘텐츠 운영은 느려집니다.
            </p>
            <div className="p-4 bg-blue-50/50 border border-blue-100/50 rounded-2xl">
              <p className="font-bold text-slate-900 mb-1">💡 TRUSTA는 이 사이에 있습니다.</p>
              매번 새로 설명하지 않아도, 브랜드 기준과 국가별 기준을 바탕으로 문구를 점검하고 대체 문구를 제안하며 월간 운영 흐름까지 잡아드립니다.
            </div>
          </div>
        </div>
      </section>

      {/* 10. 기존 방식 vs TRUSTA */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <TimelineComparison />
        </div>
      </section>

      {/* 11. 그래서, TRUSTA */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
                TRUSTA 포지셔닝
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
                그래서, TRUSTA
              </h2>
              <div className="text-sm text-slate-600 space-y-3 font-sans leading-relaxed">
                <p className="font-semibold text-slate-900">
                  일반 AI는 문구를 만듭니다.
                </p>
                <p>
                  하지만 해외 마케팅에서는 그 문구가 어느 나라 기준에서 위험해질 수 있는지, 어떤 플랫폼에서 반려될 수 있는지, 상담 전환까지 이어지는 흐름인지까지 함께 봐야 합니다.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 md:p-8 rounded-3xl space-y-4 text-xs md:text-sm font-sans text-slate-600 leading-relaxed text-left shadow-xs">
              <p>
                TRUSTA는 단순 번역 서비스가 아닙니다.<br />
                예쁜 문장 제작 도구도 아닙니다.<br />
                광고 카피만 뽑는 AI도 아닙니다.
              </p>
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                <p className="font-bold text-[#0a58ff] mb-1">
                  TRUSTA는
                </p>
                <p className="text-slate-800 font-medium">
                  국가별 표현 기준, 플랫폼 정책, 소비자 언어, 상담 전환 구조를 함께 보고 해외 발행용 문구를 설계합니다.
                </p>
              </div>
              <div className="p-4 bg-slate-900 text-white rounded-2xl text-center font-bold">
                많이 만드는 것이 목표가 아닙니다.<br />
                나가도 되는 문구를 먼저 만드는 것이 목표입니다.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. TRUSTA Logic OS */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
              콘텐츠 엔진
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              TRUSTA Logic OS
            </h2>
            <h3 className="text-base md:text-lg font-bold text-slate-700 font-sans">
              발행 전 문구 리스크를 점검하는 검증형 콘텐츠 OS
            </h3>
            <div className="text-sm text-slate-600 leading-relaxed font-sans max-w-xl mx-auto space-y-2 pt-2">
              <p>
                TRUSTA는 감으로 문구를 만들지 않습니다.
              </p>
              <p>
                브랜드 정보, 제품 장점, 고객 고민, 국가별 표현 기준, 플랫폼 정책을 하나의 판단 구조로 연결해 문구를 설계합니다.
              </p>
              <p className="text-xs text-slate-500">
                예를 들어 “피부재생”이라는 표현이 들어오면 단순히 더 예쁜 말로 바꾸지 않습니다. 먼저 이 표현이 효능 주장처럼 보이는지, 의약품 오인 가능성이 있는지, 화장품 광고 표현으로 안전한지, 국가별 표현 기준과 충돌할 수 있는지 확인합니다. 그 다음 위험한 표현은 줄이고, 브랜드 장점은 살리고, 고객이 이해하기 쉬운 대체문구로 다시 씁니다.
              </p>
              <p className="font-bold text-[#0a58ff] pt-1">
                일반 AI는 문장을 만듭니다. TRUSTA는 문구의 위험도를 먼저 보고, 더 안전하게 말할 수 있는 구조로 바꿉니다. 이것이 TRUSTA Logic OS의 차이입니다.
              </p>
            </div>
          </div>

          <LogicOSDiagram />
        </div>
      </section>

      {/* 13. 위험 문구, 이렇게 바뀝니다 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
              문구 보정 결과
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              위험 문구, 이렇게 바뀝니다
            </h2>
            <div className="text-sm text-slate-600 leading-relaxed font-sans max-w-lg mx-auto space-y-1">
              <p>“100% 개선됩니다.” → “개인차가 있을 수 있습니다.”</p>
              <p>“즉시 효과를 볼 수 있습니다.” → “사용 후 만족도 중심으로 안내합니다.”</p>
              <p>“여드름을 치료합니다.” → “트러블 피부의 진정 사용감을 고려했습니다.”</p>
              <p>“여드름을 완치합니다.” → “피부 고민 완화에 도움을 줄 수 있습니다.”</p>
              <p>“최고의 안티에이징 제품.” → “많은 고객이 선택한 보습 케어 제품.”</p>
              <p>“피부재생 효과.” → “건강한 피부 컨디션 관리를 돕는 케어.”</p>
              <p>“염증 완화.” → “민감해진 피부를 편안하게 관리하는 데 도움을 줄 수 있습니다.”</p>
              <p className="font-bold text-[#0a58ff] pt-2">
                표현을 약하게 만드는 것이 아닙니다. 규정과 심사 기준에 맞는 표현으로 다시 설계하는 것입니다.
              </p>
            </div>
          </div>

          <CopyComparison />
        </div>
      </section>

      {/* 14. TRUSTA Multi-Channel Logic */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
              채널 믹스 설계
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              TRUSTA Multi-Channel Logic
            </h2>
            <h3 className="text-base md:text-lg font-bold text-slate-700 font-sans">
              하나의 메시지를 월간 콘텐츠 로드맵으로 확장합니다
            </h3>
            <div className="text-xs md:text-sm text-slate-600 leading-relaxed font-sans text-left space-y-3 bg-slate-50 border border-slate-150 p-6 rounded-3xl">
              <p>
                TRUSTA는 하나의 문구를 여러 채널에 복사해서 뿌리지 않습니다. 먼저 브랜드의 핵심 메시지를 잡고, 그 메시지가 한 달 동안 어떤 순서로 노출되어야 하는지 설계합니다.
              </p>
              <p className="font-bold text-slate-900">
                무엇을 먼저 알려야 하는지. 어떤 콘텐츠로 관심을 끌어야 하는지. 어떤 채널에서 신뢰를 쌓아야 하는지. 어떤 문구로 상담 신청까지 연결해야 하는지. TRUSTA는 이 흐름을 기준으로 월간 콘텐츠 로드맵을 만듭니다.
              </p>
              <p>
                인스타그램은 저장형 카드뉴스와 인스타툰으로. 릴스는 짧은 시간 안에 시선을 잡는 후킹 영상으로. 블로그는 검색에 잡히고 신뢰를 쌓는 설명형 글로. 광고 카피는 심사 기준과 클릭 전환을 함께 고려한 문구로. 랜딩페이지는 고객 고민에서 상담 신청까지 이어지는 구조로. 상담봇은 문의가 예약으로 이어지는 답변 흐름으로. 각 채널은 따로 움직이지 않습니다.
              </p>
              <p className="text-[#0a58ff] font-bold">
                인스타그램에서 관심을 만들고, 릴스에서 발견을 늘리고, 블로그에서 신뢰를 쌓고, 광고에서 클릭을 만들고, 랜딩페이지에서 상담 신청을 받고, 상담봇에서 문의를 예약으로 이어갑니다. 이 과정에서 TRUSTA Logic OS가 작동합니다.
              </p>
              <p className="text-xs text-slate-400">
                브랜드 장점, 고객 고민, 국가별 표현 기준, 플랫폼 정책, 현재 트렌드, 상담 전환 문구를 연결해 각 채널에 맞는 콘텐츠로 다시 설계합니다.
              </p>
              <p className="font-bold text-slate-800 text-center border-t border-slate-200/60 pt-3">
                단순 번역 NO. 복사 붙여넣기 NO. 채널별 중복 발행 NO. 위험 표현 방치 NO.
              </p>
              <p className="font-bold text-[#0a58ff] text-center text-xs md:text-sm">
                TRUSTA는 많이 올리는 운영이 아니라, 각 채널이 서로 역할을 나눠 고객을 전환까지 데려가는 다채널 콘텐츠 운영 로직을 만듭니다.
              </p>
            </div>
          </div>

          <MultiChannelLogicRoadmap />
        </div>
      </section>

      {/* 15. TRUSTA Content Calendar */}
      <section id="showcase" className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
              운영 인터페이스
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950 leading-tight">
              TRUSTA Content Calendar
            </h2>
            <h3 className="text-base md:text-lg font-bold text-slate-700 font-sans">
              설계된 콘텐츠 흐름이 한 달 캘린더 안에 정리됩니다
            </h3>
            <div className="text-xs md:text-sm text-slate-600 leading-relaxed font-sans space-y-3">
              <p>
                TRUSTA의 콘텐츠 캘린더는 단순한 발행 일정표가 아닙니다. 앞에서 설계한 월간 콘텐츠 로드맵을 날짜와 채널별로 정리한 운영 화면입니다.
              </p>
              <p>
                이번 주에는 어떤 카드뉴스가 나갈지. 릴스는 어떤 후킹으로 시작할지. 블로그는 어떤 키워드로 신뢰를 쌓을지. 광고 카피는 어떤 문구로 테스트할지. 랜딩페이지는 어떤 메시지로 상담 신청을 받을지. 상담봇은 어떤 답변 흐름으로 문의를 받을지. 이 모든 내용이 캘린더 안에서 한눈에 보이도록 배치됩니다.
              </p>
              <p className="font-bold text-[#0a58ff]">
                대표님이 매번 “이번 주에는 뭘 올리지?”, “인스타와 블로그를 어떻게 연결하지?”, “광고 문구는 무엇으로 테스트하지?”, “상담 신청까지 어떤 흐름으로 이어야 하지?” 고민하지 않아도 됩니다.
              </p>
              <p className="text-slate-800 font-semibold text-xs">
                콘텐츠는 계획되고, 문구는 검수되고, 채널은 연결되고, 브랜드 메시지는 한 방향으로 이어집니다. 이것이 TRUSTA Content Calendar의 역할입니다.
              </p>
            </div>
          </div>

          {/* New SaaS-like Interactive Calendar Dashboard Component */}
          <ContentCalendarDashboard />

          <div className="pt-6 text-center">
            <p className="text-xs text-slate-400 font-bold mb-4 font-sans">
              ▼ 아래의 실시간 해외 고객 유치 기획 산출물 체험기에서 언어별/채널별 실제 번역/검수 보고서도 자세히 분석하실 수 있습니다.
            </p>
            {/* Load Interactive Deliverables Showcase */}
            <DeliverablesShowcase />
          </div>
        </div>
      </section>

      {/* 16. TRUSTA 채널 최적화 6단계 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
              채널 최적화
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              TRUSTA 채널 최적화 6단계
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              많이 하는 것이 아니라, 맞는 채널을 고르고 각 채널에 맞게 바꾸고 성과에 따라 조정하는 것입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left font-sans">
            {[
              { step: "1단계", title: "브랜드·국가 진단", desc: "진출 국가, 제품 특징, 현재 쓰는 문구를 확인합니다." },
              { step: "2단계", title: "핵심 채널 선정", desc: "페이스북, 인스타그램, 블로그, 릴스, 랜딩페이지, 상담봇 중 브랜드에 맞는 핵심 채널과 보조 채널을 나눕니다." },
              { step: "3단계", title: "채널별 메시지 변환", desc: "같은 제품 문구라도 인스타용, 광고용, 블로그용, 챗봇용으로 다르게 설계합니다." },
              { step: "4단계", title: "위험 문구 검수", desc: "효능 보장, 의약품 오인, 최상급 표현, 플랫폼 반려 가능성을 확인합니다." },
              { step: "5단계", title: "운영 캘린더 배치", desc: "채널별 콘텐츠를 월간 캘린더에 배치하고 검수 상태와 발행 흐름을 표시합니다." },
              { step: "6단계", title: "리포트 개선", desc: "조회, 저장, 클릭, 문의, 상담 전환 데이터를 보고 다음 달 문구와 채널 비중을 조정합니다." }
            ].map((s, idx) => (
              <div key={idx} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
                <span className="text-xs font-black text-[#0a58ff]">{s.step}</span>
                <p className="text-sm font-black text-slate-900">{s.title}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17. 고객이 얻는 것 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8 text-center">
          <div className="max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              핵심 이점
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              고객이 얻는 것
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              TRUSTA가 제공하는 비용 절감 및 브랜드 집중 가치를 가시적으로 확인해 보세요.
            </p>
          </div>

          <CustomerBenefits />
        </div>
      </section>

      {/* 18. 월간 운영비 절감 계산기 */}
      <section id="savings-calc" className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 inline-block uppercase">
              월간 운영비 절감 계산기
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              고정비 및 검수 지출 최적화 산출
            </h2>
          </div>
          <CostSavingsCalculator />
        </div>
      </section>

      {/* 19. 외국어 가능 직원 뽑으면 되지 않나요? */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[10px] font-black tracking-widest text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-3 py-1 inline-block uppercase">
                FAQ 분석
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950 leading-tight">
                외국어 가능 직원<br className="sm:hidden" /> 뽑으면 되지 않나요?
              </h2>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-sans">
                외국어를 잘하는 직원이 있어도 문제는 남습니다. 번역은 가능합니다.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 rounded-3xl space-y-4 text-xs font-sans text-slate-600 leading-relaxed">
              <p>
                하지만 마케팅이 되는 문장인지, 현지 소비자가 신뢰하는 말투인지, 광고 심사에 걸릴 표현인지, 상담으로 이어지는 구조인지는 또 다른 문제입니다.
              </p>
              <p className="font-bold text-slate-950">
                채용으로 풀면 고정비가 됩니다. 그리고 채용해도 숙제는 남습니다. 언어가 아니라, 말의 구조라는 숙제입니다.
              </p>
              <div className="p-3 bg-slate-900 text-white rounded-xl text-center font-bold">
                TRUSTA는 단순히 말을 바꾸지 않습니다. 현지 소비자가 믿고 문의하도록 문구와 상담 흐름을 함께 설계합니다.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20. 국가별 상담 설계 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
            안심 상담 설계
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
            국가별 상담 설계
          </h2>
          <div className="p-6 md:p-8 bg-slate-50 border border-slate-100 rounded-3xl text-left space-y-4 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
            <p>
              일본어를 몰라도, 중국어를 몰라도, 현지 직원이 없어도 괜찮습니다. TRUSTA는 국가별로 상담 흐름을 설계합니다.
            </p>
            <p className="font-bold text-slate-850">
              국가별 표현 방식, 현지 소비자가 쓰는 말투, 자주 나오는 질문, 브랜드 톤, 위험 표현 회피, 예약 유도 문장, 문의 후 상담 연결 흐름.
            </p>
            <p>
              번역은 언어를 바꾸지만, 상담 설계는 신뢰의 순서를 만듭니다. 해외 고객은 예쁜 문장보다 불안이 줄어드는 답변에 반응합니다. TRUSTA는 그 답변의 순서를 설계합니다.
            </p>
          </div>
        </div>
      </section>

      {/* 21. 문의를 예약으로 잇는 AI 상담봇 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              AI 챗봇 솔루션
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              문의를 예약으로 잇는 AI 상담봇
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              TRUSTA의 챗봇은 회사 정보만 넣고 답하는 일반 챗봇이 아닙니다.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-3xl space-y-4 text-xs md:text-sm text-slate-600 font-sans leading-relaxed text-left">
            <p className="font-bold text-slate-900">지식 데이터베이스 구조화 범위:</p>
            <p>
              브랜드 정보, 제품 장점, 성분·주의사항, 국가별 자주 묻는 질문, 광고 표현 리스크, 전환 카피 패턴, 상담 유도 문장, 안심 구매 흐름, 카운셀링 스크립트, 상담 후 follow-up 문구.
            </p>
            <p>
              여기에 공개 연구, 검증된 마케팅 원칙, 글로벌 전환 카피 레퍼런스를 브랜드 상황에 맞게 정리해 반영합니다. 무작정 설득하는 챗봇이 아닙니다. 고객의 질문을 이해하고, 위험 표현은 피하고, 브랜드 장점을 연결하고, 상담 신청으로 이어지게 만드는 구조입니다.
            </p>
          </div>

          <ChatbotFlow />
        </div>
      </section>

      {/* 22. 왜 TRUSTA를 만들었나 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 text-left space-y-8">
          <div className="text-center">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              대표 메시지
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950 mt-2">
              왜 TRUSTA를 만들었나
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left side text block */}
            <div className="lg:col-span-7 p-6 md:p-8 bg-slate-900 text-white rounded-3xl space-y-5 text-xs md:text-sm leading-relaxed font-sans relative overflow-hidden flex flex-col justify-center">
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-slate-800/50 rounded-full blur-3xl"></div>
              <p className="relative z-10">
                문구를 만드는 AI는 이미 많습니다. 하지만 저희가 계속 마주친 문제는 문구가 없어서가 아니었습니다.
              </p>
              <p className="text-[#3b82f6] font-extrabold relative z-10">
                문구가 위험한 줄 모른 채 해외 콘텐츠를 발행하는 것이 문제였습니다.
              </p>
              <p className="relative z-10">
                TRUSTA 대표는 MBA 과정에서 마케팅 전략과 사업 전략을 공부하며 브랜드가 성장할수록 “표현 관리”가 얼마나 중요한지 보았습니다. 좋은 제품만으로는 부족합니다.
              </p>
              <p className="relative z-10">
                어떤 표현을 쓰는지, 어떤 국가 기준에 맞추는지, 어떤 채널에서 어떻게 말하는지, 어떤 상담 흐름으로 문의를 안심 구매까지 연결하는지가 매출과 리스크를 함께 좌우합니다.
              </p>
              <p className="font-semibold text-slate-300 relative z-10">
                그래서 TRUSTA는 순서를 바꿨습니다.<br />
                많이 만들기 전에, 먼저 검증합니다. 번역하기 전에, 먼저 위험 문구를 봅니다. 광고를 태우기 전에, 먼저 콘텐츠가 나가도 되는지 확인합니다.
              </p>
              <p className="text-[#3b82f6] font-bold text-center pt-2 relative z-10">
                TRUSTA가 만드는 것은 그럴듯한 문구가 아니라 해외에서 운영 가능한 문구 구조입니다.
              </p>
            </div>

            {/* Right side Certificate Block */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-center items-center space-y-4">
              <div className="text-center space-y-1">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase bg-slate-200/60 px-2.5 py-0.5 rounded-full inline-block">
                  성균관대학교 경영전문대학원
                </span>
                <h4 className="text-xs font-bold text-slate-900">대표이사 MBA 학위수여증명서 (원본)</h4>
              </div>
              <div className="w-full flex justify-center">
                <MbaCertificate />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 23. 해외 네트워크 연계 */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-8">
          <div className="space-y-3">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              광고 시너지 연계
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              해외 네트워크 연계
            </h2>
            <p className="text-xs md:text-sm text-slate-500 max-w-xl mx-auto font-sans">
              콘텐츠는 검증되어야 하고, 광고는 그다음입니다. TRUSTA는 위험 문구를 먼저 점검한 뒤, 필요 시 해외 네트워크 연계를 통해 광고 운영과 성과 분석까지 확장합니다. 검증된 콘텐츠 위에 해외 광고 운영을 얹는 구조입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
            {/* 캠페인 결과 1 */}
            <div className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <span className="text-[10px] font-black tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-0.5 inline-block uppercase">
                  캠페인 결과 1
                </span>
                <div className="text-xs md:text-sm font-extrabold text-slate-900 leading-relaxed font-sans">
                  <p>약 3개월간 광고비 $738,</p>
                  <p>구매 194건, 매출 $12,675.77,</p>
                  <p>ROAS 17.18배.</p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <CampaignEvidence campaignId={1} />
              </div>
            </div>

            {/* 캠페인 결과 2 */}
            <div className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <span className="text-[10px] font-black tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-0.5 inline-block uppercase">
                  캠페인 결과 2
                </span>
                <div className="text-xs md:text-sm font-extrabold text-slate-900 leading-relaxed font-sans">
                  <p>약 3개월간 구매 374건,</p>
                  <p>구매당 광고비 $7.27,</p>
                  <p>전 기간 대비 구매 약 53배.</p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <CampaignEvidence campaignId={2} />
              </div>
            </div>

            {/* 캠페인 결과 3 */}
            <div className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <span className="text-[10px] font-black tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-0.5 inline-block uppercase">
                  캠페인 결과 3
                </span>
                <div className="text-xs md:text-sm font-extrabold text-slate-900 leading-relaxed font-sans">
                  <p>약 1개월간 구매 2,489건,</p>
                  <p>구매 전환 매출 $13.1만,</p>
                  <p>ROAS 3.75배.</p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <CampaignEvidence campaignId={3} />
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 font-bold leading-relaxed">
            성과를 보려면 먼저 광고에 태울 문구가 안전해야 합니다. 광고비를 쓰기 전, 문구 리스크부터 줄이세요.
          </p>

          <div className="text-[10.5px] text-slate-400 font-medium max-w-2xl mx-auto font-sans text-left">
            ※ 위 수치는 특정 캠페인 결과이며, TRUSTA의 성과 보장 문구가 아닙니다. 브랜드, 국가, 제품, 예산, 소재, 시즌에 따라 결과는 달라질 수 있습니다.
          </div>
        </div>
      </section>

      {/* 24. 제작물 라인업 */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              제작물 포트폴리오
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              제작물 라인업
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              TRUSTA는 검증형 콘텐츠 운영에 필요한 제작물을 함께 설계합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-left">
            {[
              "인스타 카드뉴스", "인스타 캐러셀", "릴스 기획", "UGC 스타일 콘텐츠",
              "페이스북 광고 소재", "스레드/X 문구", "현지화 이미지", "상세페이지",
              "랜딩페이지", "SEO 블로그", "AEO 블로그", "GEO 블로그",
              "상담 스크립트", "챗봇 답변", "예약 유도 문구", "월간 리포트"
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-slate-150 rounded-xl font-bold text-slate-800 hover:border-slate-350 transition">
                {item}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-slate-500 font-bold mt-6">
            “형태는 달라도 전부 같은 관문을 지납니다. 발행 전, 리스크 사전 점검.”
          </p>
        </div>
      </section>

      {/* 25. TRUSTA 운영 프로세스 */}
      <section id="process-loop" className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <InfiniteLoopProcess />
        </div>
      </section>

      {/* 26. FAQ Section */}
      <section id="faq" className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
              FAQ
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-950">
              가장 자주 묻는 질문
            </h2>
          </div>
          <FAQSection />
        </div>
      </section>

      {/* 27 & 29. 무료 리스크 진단 신청 양식 */}
      <section id="contact" className="py-20 bg-slate-950 text-white relative">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-4">
            <span className="text-[10px] font-black tracking-widest text-indigo-400 bg-indigo-950 border border-indigo-900 rounded-full px-3 py-1 inline-block uppercase">
              Contact Us
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-black text-white">
              무료 리스크 진단
            </h2>
          </div>
          <DiagnosticForm />
        </div>
      </section>

      {/* 30. 마지막 CTA & Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-4xl font-serif font-black">
              해외 시장은 넓습니다.<br /> 하지만 기준은 더 촘촘합니다.
            </h3>
            <p className="text-sm text-slate-400 max-w-lg mx-auto font-sans leading-relaxed">
              제품은 준비됐는데 문구가 준비되지 않았다면, 아직 발행하기 이릅니다. K-뷰티 해외 진출 전, 문구부터 검수하세요.
            </p>
          </div>

          <div className="p-6 bg-slate-950 rounded-2xl max-w-md mx-auto border border-slate-800 text-slate-300 text-xs text-left leading-relaxed font-sans space-y-2">
            <p className="font-bold text-white">TRUSTA가 바꾸는 글로벌 빌드:</p>
            <p>TRUSTA가 위험한 표현은 줄이고, 채널별 메시지는 맞추고, 전환되는 흐름은 살리고, 매달 쌓이는 콘텐츠를 운영 가능한 구조로 바꿔드립니다.</p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-[#0a58ff] hover:bg-blue-600 text-white rounded-full text-xs md:text-sm font-black transition cursor-pointer"
            >
              무료 리스크 진단 신청하기
            </button>
          </div>

          <div className="pt-12 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-2 font-sans">
            <p>© {new Date().getFullYear()} TRUSTA. All rights reserved.</p>
            <p>TRUSTA는 브랜드의 글로벌 콘텐츠 규제 리스크를 실시간 점검하고 대안 표현을 수립하는 서비스 파트너입니다.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
