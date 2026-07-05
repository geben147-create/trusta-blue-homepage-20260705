import React, { useState } from 'react';
import { Image, Upload, FileText, CheckCircle2 } from 'lucide-react';

const assetUrl = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`;

export function MbaCertificate() {
  const [imageSrc, setImageSrc] = useState<string>(assetUrl('mba_certificate.jpg'));
  const [attempt, setAttempt] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);

  const handleImageError = () => {
    if (attempt === 0) {
      // Try .png next
      setImageSrc(assetUrl('mba_certificate.png'));
      setAttempt(1);
    } else if (attempt === 1) {
      // Try .jpeg next
      setImageSrc(assetUrl('mba_certificate.jpeg'));
      setAttempt(2);
    } else {
      // All fallback attempts failed, show instructions
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className="w-full max-w-[420px] mx-auto bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center font-sans space-y-4 shadow-sm">
        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600 animate-pulse">
          <Upload className="w-6 h-6" />
        </div>
        
        <div className="space-y-1.5">
          <h5 className="text-xs font-black text-slate-800">대표 MBA 학위수여증명서 등록 대기 중</h5>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            원본 그대로의 비율을 보존하여 완벽하게 연동하기 위해 아래 가이드에 따라 원본 이미지 파일을 올려주세요.
          </p>
        </div>

        <div className="p-3 bg-white border border-slate-200 rounded-xl text-left text-[10px] space-y-2 text-slate-600">
          <p className="font-bold text-slate-800 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            업로드 방법 (간단한 드래그 앤 드롭):
          </p>
          <ol className="list-decimal pl-4 space-y-1 leading-relaxed">
            <li>왼쪽 파일 탐색기에서 <span className="font-bold text-blue-600">public/</span> 폴더를 클릭합니다.</li>
            <li>소지하신 원본 증명서 이미지 파일을 드래그하여 public 폴더에 넣습니다.</li>
            <li>파일명과 확장자를 <span className="font-bold bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">mba_certificate.png</span> (또는 <span className="font-mono text-slate-800">.jpg</span>)로 변경해 주세요.</li>
          </ol>
        </div>

        <div className="text-[9px] text-slate-400 font-medium bg-slate-100/50 py-1 rounded">
          ※ 업로드 즉시 비율 왜곡이나 가공 없이 원본 화면에 즉각 반영됩니다.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] mx-auto flex flex-col items-center">
      <div className="relative group overflow-hidden rounded-lg shadow-xl border border-slate-200 bg-white">
        <img
          src={imageSrc}
          alt="대표 MBA 학위수여증명서"
          onError={handleImageError}
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute top-2 right-2 bg-emerald-500/90 text-white px-2 py-0.5 rounded text-[8px] font-bold flex items-center gap-1 shadow">
          <CheckCircle2 className="w-3 h-3" /> 원본 증명 확인됨
        </div>
      </div>
    </div>
  );
}
