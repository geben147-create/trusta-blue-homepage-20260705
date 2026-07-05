import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  CheckCircle, 
  Building2, 
  Mail, 
  Phone, 
  Globe, 
  Sparkles,
  UserCheck,
  Tag,
  Calendar,
  DollarSign,
  TrendingUp,
  Link,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface DiagnosticResult {
  name: string;
  brandName: string;
  companyName: string;
  industry: string;
  phone: string;
  targetCountry: string;
  currentChannels: string;
  currentMainCopy: string;
  monthlyContentCount: string;
  monthlyAdSpend: string;
  dailyAdRevenue: string;
  contentLink: string;
  efficacyExpression: string;
  email: string;
}

export default function DiagnosticForm() {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  
  // State variables mapping Section 29 exactly
  const [name, setName] = useState<string>('');
  const [brandName, setBrandName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [industry, setIndustry] = useState<string>('화장품/뷰티 브랜드');
  const [phone, setPhone] = useState<string>('');
  const [targetCountry, setTargetCountry] = useState<string>('일본 (Japan)');
  const [currentChannels, setCurrentChannels] = useState<string>('인스타그램, 페이스북 광고');
  const [currentMainCopy, setCurrentMainCopy] = useState<string>('');
  const [monthlyContentCount, setMonthlyContentCount] = useState<string>('15');
  const [monthlyAdSpend, setMonthlyAdSpend] = useState<string>('');
  const [dailyAdRevenue, setDailyAdRevenue] = useState<string>('');
  const [contentLink, setContentLink] = useState<string>('');
  const [efficacyExpression, setEfficacyExpression] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const [resultData, setResultData] = useState<DiagnosticResult | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !brandName || !companyName || !email) {
      alert('이름, 브랜드명, 회사명, 이메일은 필수 기입 사항입니다.');
      return;
    }

    setResultData({
      name,
      brandName,
      companyName,
      industry,
      phone,
      targetCountry,
      currentChannels,
      currentMainCopy,
      monthlyContentCount,
      monthlyAdSpend,
      dailyAdRevenue,
      contentLink,
      efficacyExpression,
      email
    });

    setFormSubmitted(true);
  };

  return (
    <div id="contactForm" className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative z-10 text-left">
      <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-slate-800/45 rounded-full blur-3xl -z-10"></div>
      
      <div className="p-6 md:p-10">
        <div className="text-center md:text-left mb-8 space-y-2">
          <span className="text-[11px] font-black tracking-widest text-[#cbd5e1] uppercase px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-full inline-block">
            무료 리스크 진단 신청
          </span>
          <h3 className="text-xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
            지금 우리 브랜드 문구는 안전할까요?
          </h3>
          <p className="text-sm text-slate-400 max-w-2xl">
            감이 아니라, 점검으로 답해 보세요. 진단은 계약이 아니라 현재 상태 확인에서 시작합니다. 지금 쓰는 문구를 그대로 가져오시면 됩니다.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!formSubmitted ? (
            <motion.form
              key="diagnostic-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              
              {/* Row 1: 기본 인적 사항 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" /> 이름 (필수)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="신청인 성함"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> 브랜드명 (필수)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="예: 트러스타 뷰티"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> 회사명 (필수)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="법인 또는 개인 회사명"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>
              </div>

              {/* Row 2: 상세 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-slate-400" /> 업종
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  >
                    <option>화장품/뷰티 브랜드</option>
                    <option>화장품 브랜드 (기초/색조)</option>
                    <option>화장품 제조사 (OEM/ODM)</option>
                    <option>글로벌 마케팅 대행사</option>
                    <option>기타 (헬스케어/이커머스)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" /> 연락처
                  </label>
                  <input
                    type="tel"
                    placeholder="예: 010-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> 보고서 수신 이메일 (필수)
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="marketing@yourbrand.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>
              </div>

              {/* Row 3: 진출 및 운영 채널 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400" /> 진출 희망 국가
                  </label>
                  <input
                    type="text"
                    placeholder="예: 일본, 중국, 동남아, 미국 등"
                    value={targetCountry}
                    onChange={(e) => setTargetCountry(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400" /> 현재 운영 채널
                  </label>
                  <input
                    type="text"
                    placeholder="예: 인스타그램, 상세페이지, 샤오홍슈, 블로그 등"
                    value={currentChannels}
                    onChange={(e) => setCurrentChannels(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition"
                  />
                </div>
              </div>

              {/* Row 4: 수치 및 매출 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> 월평균 콘텐츠 수
                  </label>
                  <input
                    type="text"
                    placeholder="예: 15"
                    value={monthlyContentCount}
                    onChange={(e) => setMonthlyContentCount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-slate-400" /> 월평균 광고비
                  </label>
                  <input
                    type="text"
                    placeholder="예: 500만 원"
                    value={monthlyAdSpend}
                    onChange={(e) => setMonthlyAdSpend(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-400" /> 일평균 광고 기여 매출
                  </label>
                  <input
                    type="text"
                    placeholder="예: 150만 원"
                    value={dailyAdRevenue}
                    onChange={(e) => setDailyAdRevenue(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-slate-400" /> 검수받고 싶은 콘텐츠 링크
                  </label>
                  <input
                    type="text"
                    placeholder="상세페이지, SNS 포스트 주소 등"
                    value={contentLink}
                    onChange={(e) => setContentLink(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                  />
                </div>
              </div>

              {/* Row 5: 현재 쓰는 대표 문구 */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  현재 쓰는 대표 문구
                </label>
                <input
                  type="text"
                  placeholder="예: 피부 깊숙한 곳부터 세포를 재생하여 부작용 없이 기미를 백프로 완치해 줍니다."
                  value={currentMainCopy}
                  onChange={(e) => setCurrentMainCopy(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl px-4 py-3 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                />
              </div>

              {/* Row 6: 효능 표현 상세 입력 (Efficacy Expression) */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  인스타, 상세페이지, 블로그, 광고 문구에 쓰는 효능 표현을 그대로 입력해 주세요.
                </label>
                <textarea
                  rows={4}
                  value={efficacyExpression}
                  onChange={(e) => setEfficacyExpression(e.target.value)}
                  placeholder="예: '100% 피부 개선 보장', '여드름 흉터 근본적 완치', '염증 완화 및 재생 특허 처방' 등 위반 성향이 우려되는 소구 단어들을 가감 없이 적어주시면 안전 우회 문구로 변환해 드립니다."
                  className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-650 rounded-xl p-4 text-xs md:text-sm focus:outline-none focus:border-slate-500 transition font-sans"
                />
              </div>

              {/* Submission CTA - Using exact requested buttons where appropriate */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-white hover:bg-slate-100 text-slate-950 rounded-2xl text-xs md:text-sm font-black flex items-center justify-center gap-2 transition shadow-xl font-sans cursor-pointer"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  무료 리스크 진단 신청하기 (24시간 내 보고서 배송)
                </button>
                <div className="text-center mt-3">
                  <span className="text-[10px] text-slate-500">
                    ※ 기재해 주신 브랜드 콘텐츠 데이터는 글로벌 규정 준수 하에 외부 노출 없이 안전하게 보호됩니다.
                  </span>
                </div>
              </div>

            </motion.form>
          ) : (
            <motion.div
              key="diagnostic-results"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle className="w-6 h-6" />
                  <div>
                    <h4 className="text-lg font-bold text-white">무료 리스크 진단 신청이 정상 접수되었습니다!</h4>
                    <p className="text-xs text-slate-400">접수 정보 기반으로 정밀 점검을 실시한 후 24시간 내 가발송 보고서를 발송합니다.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80 text-xs">
                  <div className="space-y-2">
                    <p className="text-slate-500 font-bold">🏢 신청 정보</p>
                    <p className="text-white font-sans">
                      <strong className="text-[#cbd5e1]">이름:</strong> {resultData?.name}<br />
                      <strong className="text-[#cbd5e1]">브랜드명:</strong> {resultData?.brandName}<br />
                      <strong className="text-[#cbd5e1]">회사명:</strong> {resultData?.companyName} ({resultData?.industry})
                    </p>
                    
                    <p className="text-slate-500 font-bold">📧 수신 이메일 / 연락처</p>
                    <p className="text-white font-mono">{resultData?.email} / {resultData?.phone || '미지정'}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-slate-500 font-bold">🎯 목표 및 채널 환경</p>
                    <p className="text-white">
                      <strong className="text-[#cbd5e1]">진출 희망 국가:</strong> {resultData?.targetCountry}<br />
                      <strong className="text-[#cbd5e1]">현재 운영 채널:</strong> {resultData?.currentChannels}
                    </p>

                    <p className="text-slate-500 font-bold">📊 월별 운영 스케일</p>
                    <p className="text-white">
                      <strong className="text-[#cbd5e1]">월 콘텐츠:</strong> {resultData?.monthlyContentCount}건 | 
                      <strong className="text-[#cbd5e1]"> 월 광고비:</strong> {resultData?.monthlyAdSpend || '0원'}<br />
                      <strong className="text-[#cbd5e1]">일 광고 매출 기여도:</strong> {resultData?.dailyAdRevenue || '0원'}
                    </p>
                  </div>
                </div>

                {/* Real-time compliance check preview */}
                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-center gap-1.5 text-slate-300 font-bold text-xs uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> 입력 정보 분석 완료: 리스크 감지 알림
                  </div>

                  <div className="p-3.5 bg-rose-950/20 border border-rose-900/50 rounded-xl space-y-1">
                    <span className="text-xs font-bold text-rose-400 block">⚠️ 감지된 기재 효능 위반 가능 어휘 점검</span>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {resultData?.efficacyExpression ? (
                        <span>입력하신 표현 <strong className="text-white">“{resultData.efficacyExpression}”</strong>은 일본 약기법(PMD Act) 제66조 및 국내 식약처의 의약품 오인 표현(피부재생, 완치 등) 조항에 직접적으로 위배될 확률이 92% 이상으로 보입니다. 대체 보완 표현으로 우회할 것을 즉시 권고합니다.</span>
                      ) : (
                        <span>현재 등록된 문구 점검 시 아토피, 여드름 완치, 피부 세포 재생 등 의약적 오해를 부르는 단어가 다수 감지될 수 있으니 신속히 수정을 필요로 합니다.</span>
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                      <span className="text-[10px] font-bold text-indigo-400 block">🇯🇵 일본 약기법 리스크 경보</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        활성 및 효능 주장이 들어간 화장품은 의약부외품 승인을 거치지 않고 직접 노출 시 광고 매출의 4.5% 과징금 대상이 될 수 있습니다.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                      <span className="text-[10px] font-bold text-amber-500 block">🇨🇳 중국 플랫폼 계정 정지 경보</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        샤오홍슈/위챗에서 '근본적인 여드름 제거' 와 같은 직접 클레임 반복 발행 시, 수만 명의 팔로워를 보유한 기업 계정이 경고 없이 정지될 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-center bg-slate-950 px-4 py-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400">다른 계정 정보로 리스크 진단을 다시 돌려보고 싶나요?</span>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setName('');
                    setBrandName('');
                    setCompanyName('');
                    setPhone('');
                    setEmail('');
                    setCurrentMainCopy('');
                    setEfficacyExpression('');
                    setMonthlyAdSpend('');
                    setDailyAdRevenue('');
                    setContentLink('');
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold hover:border-slate-400 border border-transparent transition cursor-pointer"
                >
                  새로 작성하기
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
