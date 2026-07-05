import { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  Video, 
  Bot, 
  Layout as LayoutIcon, 
  Image as ImageIcon,
  MousePointerClick
} from 'lucide-react';

interface CalendarEvent {
  day: number;
  channel: '카드뉴스' | '릴스' | '블로그' | '광고' | '랜딩' | '챗봇';
  title: string;
  status: '검수 대기' | '수정 완료' | '발행 준비';
  originalText: string;
  revisedText: string;
  issues: string[];
}

export default function ContentCalendarDashboard() {
  const [selectedEventId, setSelectedEventId] = useState<string>('day10-reels');

  const events: Record<string, CalendarEvent> = {
    'day3-cardnews': {
      day: 3,
      channel: '카드뉴스',
      title: '환절기 건조함 및 속당김 안심 가이드',
      status: '발행 준비',
      originalText: '건조하고 푸석한 피부를 하루 만에 완벽히 재생시키고 주름도 100% 다 없애줍니다.',
      revisedText: '乾燥してつっぱる肌にうるおいを与え、キメを整える保湿ケアです。お配りするハトムギエキス配合クリームを併用していただくことで、通常1〜2週間の水分バリア安定周期をサポートします。',
      issues: ['"하루 만에 재생", "주름 100% 제거" - 단기간 치료 효능 및 효과 단정 표현 우회']
    },
    'day5-blog': {
      day: 5,
      channel: '블로그',
      title: '안티에이징 라인 성분 안전성 FAQ',
      status: '수정 완료',
      originalText: '피부 속 깊은 주름을 세포 단계부터 완벽히 지워주고 노화를 평생 방지해줘요.',
      revisedText: 'Our premium anti-aging essence contains double-moisturizing factors that care for fine lines and strengthen the outer moisture barrier over a continuous skincare routine.',
      issues: ['"세포 단계부터 지워주고", "노화 평생 방지" - 노화 세포 치료 및 평생 효과 오인 표현 우회']
    },
    'day10-reels': {
      day: 10,
      channel: '릴스',
      title: '홈케어 전 필수 자가 진단 가이드',
      status: '발행 준비',
      originalText: '이 앰플 안 쓰시면 피부가 폭삭 늙어버리고 피부염 걸리는 걸 막을 방법이 없습니다.',
      revisedText: 'A personalized hydration check allows for the selection of the correct serum formulation, enhancing the skin barrier against external stressors.',
      issues: ['"폭삭 늙어버린다", "피부염 유발" - 영구 손상 및 의학적 공포심 조장 표현 차단']
    },
    'day12-ad': {
      day: 12,
      channel: '광고',
      title: '탄력 개선 집중 케어 페스티벌 카피',
      status: '수정 완료',
      originalText: '단 일주일 만에 완벽한 무결점 아기 피부로 100% 재생되는 기적을 경험하세요!',
      revisedText: '건강한 피부 장벽 개선을 위한 고순도 저자극 스킨부스터 앰플 케어를 제안하며, 건조한 계절에 촉촉한 수분 윤기를 선사합니다.',
      issues: ['"완벽한 무결점", "100% 재생", "기적" - 최상급 주장 및 허위 과장 표현 전체 우회']
    },
    'day17-landing': {
      day: 17,
      channel: '랜딩',
      title: '스킨 핏 케어 특별 기획전',
      status: '검수 대기',
      originalText: '바르는 즉시 턱살이 완전히 사라져 칼 대지 않아도 V라인 얼굴이 반쪽이 됩니다.',
      revisedText: '피부 탄력 결을 쫀쫀하게 가꾸어주는 리프팅 마사지 크림으로, 아침 저녁 부드러운 롤링 케어를 통해 매끄러운 턱선 광채를 연출합니다.',
      issues: ['"턱살이 완전히 사라진다", "얼굴이 반쪽이 된다" - 화장품 한계를 벗어난 비과학적 신체 변화 단정 표현 수정']
    },
    'day24-chatbot': {
      day: 24,
      channel: '챗봇',
      title: '야간 문의 자동 안내 플로우',
      status: '발행 준비',
      originalText: '우리 뷰티숍 에센스가 세계에서 제일 부작용 없고 기미 백프로 고치니까 걱정 마세요.',
      revisedText: '본 브랜드는 저자극 테스트 및 안심 처방 가이드에 맞춰 엄격하게 관리되고 있으며, 발생 가능한 피부 타입별 특이 성분 정보를 사전에 투명하게 매핑해 민감성 고민을 배려합니다.',
      issues: ['"세계 최고", "기미 완치", "부작용 없음" - 불법적인 효능 보장 및 화장품 한계를 벗어난 과장 표현 시정']
    }
  };

  const getEventIcon = (channel: CalendarEvent['channel']) => {
    switch (channel) {
      case '카드뉴스': return <ImageIcon className="w-3.5 h-3.5" />;
      case '릴스': return <Video className="w-3.5 h-3.5" />;
      case '블로그': return <FileText className="w-3.5 h-3.5" />;
      case '광고': return <MousePointerClick className="w-3.5 h-3.5" />;
      case '랜딩': return <LayoutIcon className="w-3.5 h-3.5" />;
      case '챗봇': return <Bot className="w-3.5 h-3.5" />;
    }
  };

  const getStatusStyle = (status: CalendarEvent['status']) => {
    switch (status) {
      case '검수 대기': return 'bg-amber-50 text-amber-600 border-amber-200';
      case '수정 완료': return 'bg-blue-50 text-blue-600 border-blue-200';
      case '발행 준비': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
    }
  };

  const selectedEvent = events[selectedEventId];

  // Render a 35-day grid (5 weeks) mimicking a calendar month (e.g. starting on Wednesday)
  const daysInGrid = Array.from({ length: 35 }, (_, i) => {
    const dayNumber = i - 2; // Offset to start 1st on Wednesday
    return dayNumber > 0 && dayNumber <= 31 ? dayNumber : null;
  });

  return (
    <div className="w-full bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition text-left">
      {/* SaaS Dashboard Header */}
      <div className="bg-slate-50 border-b border-slate-100 p-5 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] uppercase font-mono">
              Live Campaign Manager
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-slate-900 font-sans">
            TRUSTA Content Calendar
          </h4>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-2xs font-mono">
          <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-slate-900" />
          <span>2026. 07</span>
          <ChevronRight className="w-4 h-4 cursor-pointer hover:text-slate-900" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {/* Left: Interactive Calendar Grid */}
        <div className="lg:col-span-7 p-4 md:p-6 space-y-4">
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider border-b border-slate-100 pb-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {daysInGrid.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="aspect-square bg-slate-50/40 rounded-lg"></div>;
              }

              // Check if there is an event on this day
              const dayEventEntry = Object.entries(events).find(([_, ev]) => ev.day === day);
              const eventId = dayEventEntry ? dayEventEntry[0] : null;
              const event = dayEventEntry ? dayEventEntry[1] : null;
              const isSelected = eventId === selectedEventId;

              return (
                <div 
                  key={`day-${day}`} 
                  onClick={() => eventId && setSelectedEventId(eventId)}
                  className={`aspect-square p-1 md:p-1.5 rounded-xl border flex flex-col justify-between transition-all ${
                    event 
                      ? 'cursor-pointer hover:border-[#0a58ff]/50' 
                      : 'bg-white border-slate-100 text-slate-300'
                  } ${
                    isSelected 
                      ? 'border-[#0a58ff] bg-blue-50/20 ring-2 ring-[#0a58ff]/10 shadow-xs' 
                      : event 
                        ? 'border-slate-200 bg-white' 
                        : 'border-slate-100'
                  }`}
                >
                  <span className={`text-[10px] font-black font-mono ${event ? 'text-slate-800' : 'text-slate-400'}`}>
                    {day}
                  </span>

                  {event && (
                    <div className={`p-0.5 md:p-1 rounded-md text-[8px] md:text-[9px] font-bold flex items-center justify-center gap-1 border ${getStatusStyle(event.status)}`}>
                      {getEventIcon(event.channel)}
                      <span className="hidden sm:inline-block truncate">{event.channel}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-4 items-center justify-center text-[10px] text-slate-500 font-sans border-t border-slate-100 pt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/25 border border-amber-300"></span>
              <span>검수 대기</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500/25 border border-blue-300"></span>
              <span>수정 완료</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/25 border border-emerald-300"></span>
              <span>발행 준비</span>
            </div>
          </div>
        </div>

        {/* Right: Selected Content inspector Panel */}
        <div className="lg:col-span-5 p-5 md:p-6 bg-slate-50/40 flex flex-col justify-between">
          {selectedEvent ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-150">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-slate-900 text-white rounded-lg">
                    {getEventIcon(selectedEvent.channel)}
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-sans">
                      {selectedEvent.channel} 콘텐츠 검수
                    </span>
                    <span className="text-xs font-black text-slate-800">
                      Day {selectedEvent.day} 캠페인
                    </span>
                  </div>
                </div>

                <span className={`text-[10px] font-black border px-2.5 py-1 rounded-full ${getStatusStyle(selectedEvent.status)} font-sans`}>
                  {selectedEvent.status}
                </span>
              </div>

              <div className="space-y-3 font-sans text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">콘텐츠 주제</span>
                  <p className="text-slate-800 font-extrabold">{selectedEvent.title}</p>
                </div>

                <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl space-y-1">
                  <span className="text-[9px] text-red-500 font-extrabold block">❌ 한글 원문 (과장 위험 문구 포함)</span>
                  <p className="text-slate-700 leading-normal line-through italic text-[11px]">{selectedEvent.originalText}</p>
                </div>

                <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl space-y-1">
                  <span className="text-[9px] text-emerald-600 font-extrabold block">✨ TRUSTA Logic OS 대체 교정본</span>
                  <p className="text-slate-800 font-bold leading-normal text-[11px]">{selectedEvent.revisedText}</p>
                </div>

                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">검증 엔진 리포트</span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>위험 표현 없음</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>대체문구 적용 완료</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>상담 전환 최적화 연결</span>
                    </div>
                  </div>
                </div>

                {selectedEvent.issues.length > 0 && (
                  <div className="pt-2 border-t border-slate-150">
                    <span className="text-[9px] text-amber-600 font-bold block mb-1 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> 우회 보정 기록
                    </span>
                    {selectedEvent.issues.map((issue, idx) => (
                      <p key={idx} className="text-[10px] text-slate-500 leading-normal font-sans">{issue}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-2">
              <CalendarIcon className="w-8 h-8 text-slate-300 mx-auto animate-bounce" />
              <p className="text-xs text-slate-400 font-bold">캘린더의 일정을 선택해 검수 보고서를 분석해 보세요.</p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-150 text-[10px] text-slate-400 font-sans text-center">
            대표님과 마케터가 실시간 공유하는 운영 캘린더 인터페이스
          </div>
        </div>
      </div>
    </div>
  );
}
