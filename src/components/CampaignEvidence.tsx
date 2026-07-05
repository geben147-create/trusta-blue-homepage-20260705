import React, { useState } from 'react';
import { Upload, CheckCircle2, FileImage } from 'lucide-react';

interface EvidenceProps {
  campaignId: number;
}

const assetUrl = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`;

export function CampaignEvidence({ campaignId }: EvidenceProps) {
  const [imageSrc, setImageSrc] = useState<string>(assetUrl(`campaign_${campaignId}.png`));
  const [attempt, setAttempt] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);

  const handleImageError = () => {
    if (attempt === 0) {
      // Try .jpg next
      setImageSrc(assetUrl(`campaign_${campaignId}.jpg`));
      setAttempt(1);
    } else if (attempt === 1) {
      // Try .jpeg next
      setImageSrc(assetUrl(`campaign_${campaignId}.jpeg`));
      setAttempt(2);
    } else {
      // All fallback attempts failed, show upload guides
      setHasError(true);
    }
  };

  const campaignTitles = {
    1: '캠페인 결과 1 (ROAS 17.18배)',
    2: '캠페인 결과 2 (전 기간 대비 구매 약 53배)',
    3: '캠페인 결과 3 (ROAS 3.75배)',
  };

  if (hasError) {
    return (
      <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-center font-sans space-y-3 shadow-xs">
        <div className="w-9 h-9 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
          <Upload className="w-5 h-5" />
        </div>
        
        <div className="space-y-1">
          <h5 className="text-[11px] font-bold text-slate-800">원본 증거 사진 등록 대기 중</h5>
          <p className="text-[9.5px] text-slate-500 leading-normal">
            원본 그대로 비율 수정 없이 올바르게 표시되도록 캡처 이미지를 업로드해 주세요.
          </p>
        </div>

        <div className="p-2.5 bg-white border border-slate-150 rounded-lg text-left text-[8.5px] space-y-1 text-slate-500 leading-normal">
          <p className="font-semibold text-slate-700 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-indigo-600"></span>
            빠른 등록 방법:
          </p>
          <p>
            왼쪽 파일 탐색기에서 <span className="font-bold text-indigo-600">public/</span> 폴더 안에 <span className="font-bold bg-slate-100 px-1 py-0.2 rounded text-slate-800 font-mono">campaign_{campaignId}.png</span> (또는 <span className="font-mono text-slate-800">.jpg</span>)로 사진을 업로드해 주세요.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative group overflow-hidden rounded-lg shadow border border-slate-200 bg-white">
        <img
          src={imageSrc}
          alt={campaignTitles[campaignId as keyof typeof campaignTitles] || '캠페인 결과 증빙 사진'}
          onError={handleImageError}
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
        />
        <div className="absolute top-2 right-2 bg-indigo-600/90 text-white px-2 py-0.5 rounded text-[8px] font-bold flex items-center gap-1 shadow">
          <CheckCircle2 className="w-2.5 h-2.5" /> 원본 광고 리포트 연동됨
        </div>
      </div>
    </div>
  );
}
