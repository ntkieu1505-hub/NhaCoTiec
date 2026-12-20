import React, { useState } from 'react';
import { Icon } from './common/Icon';
import {
  useCmsContent,
  useZaloSupportUrl,
  getEffectiveZaloPhone,
} from '../mocks/cmsStore';

export const ZaloChatWidget: React.FC = () => {
  const cms = useCmsContent();
  const zaloUrl = useZaloSupportUrl();
  const zaloPhone = getEffectiveZaloPhone(cms);
  const brandName = cms.footer?.brandName || 'Nhà Có Tiệc';
  const workingHours =
    cms.contact?.workingHours || cms.footer?.workingHours || '08:30 - 22:00 hàng ngày';

  const [isOpen, setIsOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    const cleanPhone = zaloPhone.replace(/\s+/g, '');
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(cleanPhone).catch(() => {});
      }
      const textarea = document.createElement('textarea');
      textarea.value = cleanPhone;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Zalo Chat Box Popup */}
      {isOpen && (
        <div
          className="w-[300px] sm:w-[330px] rounded-2xl bg-surface-card border border-border-delicate shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label="Khung chat Zalo Nhà Có Tiệc"
        >
          {/* Header */}
          <div className="bg-[#6D141A] text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#0068FF] text-white flex items-center justify-center font-bold text-[11px] tracking-tight border border-white/30 shrink-0 select-none">
                Zalo
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-sm font-bold text-white truncate leading-tight">
                  {brandName}
                </h3>
                <p className="text-[11px] text-rose-100 flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>Tư vấn qua Zalo</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng khung chat Zalo"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <Icon name="close" className="text-[17px]" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-surface-cream/60 flex flex-col gap-3 text-xs text-deep-espresso">
            {/* Welcome bubble */}
            <div className="bg-surface-card border border-border-delicate rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-2xs leading-relaxed">
              Xin chào anh/chị! Nhắn tin trực tiếp qua Zalo để{' '}
              <strong>{brandName}</strong> tư vấn mẫu thiệp cưới và hỗ trợ nhanh nhất nhé.
            </div>

            {/* Zalo phone card */}
            <div className="p-3 rounded-xl bg-surface-card border border-border-delicate flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-text-muted block">
                  Số Zalo liên hệ
                </span>
                <span className="font-mono text-sm font-bold text-burgundy-wine tracking-wide">
                  {zaloPhone}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 border transition-colors shrink-0 ${
                  copiedPhone
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-surface-subtle hover:bg-surface-container-high text-deep-espresso border-border-delicate'
                }`}
              >
                <Icon name={copiedPhone ? 'check' : 'content_copy'} className="text-[13px]" />
                <span>{copiedPhone ? 'Đã chép' : 'Sao chép'}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-text-muted px-0.5">
              <Icon name="schedule" className="text-[14px] text-gold-foil shrink-0" />
              <span>Hỗ trợ: {workingHours}</span>
            </div>

            {/* CTA Link to Zalo */}
            <a
              href={zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 rounded-full bg-[#0068FF] hover:bg-[#0057d6] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
            >
              <Icon name="chat" className="text-[17px]" />
              <span>Chat Zalo ngay</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Đóng chat Zalo' : 'Mở chat Zalo Nhà Có Tiệc'}
        title="Liên hệ qua Zalo"
        className={`relative w-14 h-14 rounded-full text-white shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 ${
          isOpen
            ? 'bg-[#6D141A] hover:bg-[#581015]'
            : 'bg-[#0068FF] hover:bg-[#0057d6]'
        }`}
      >
        {isOpen ? (
          <Icon name="close" className="text-[24px]" />
        ) : (
          <>
            <span className="font-bold text-sm tracking-tight select-none font-sans">
              Zalo
            </span>
            <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white" />
            </span>
          </>
        )}
      </button>
    </div>
  );
};
