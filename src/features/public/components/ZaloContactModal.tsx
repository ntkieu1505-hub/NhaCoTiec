import React, { useState, useEffect } from 'react';
import { Icon } from '../../../components/common/Icon';
import { Template } from '../../../types/template';
import { formatCurrency } from '../../../utils/formatters';
import {
  useCmsContent,
  useZaloSupportUrl,
  getEffectiveZaloPhone,
} from '../../../mocks/cmsStore';

interface ZaloContactCardProps {
  template?: Template | null;
  onClose?: () => void;
  isModal?: boolean;
}

export const ZaloContactCard: React.FC<ZaloContactCardProps> = ({
  template,
  onClose,
  isModal = false,
}) => {
  const cms = useCmsContent();
  const zaloUrl = useZaloSupportUrl();
  const zaloPhone = getEffectiveZaloPhone(cms);
  const zaloDisplayName = cms.settings?.zaloDisplayName || 'Zalo Nhà Có Tiệc';
  const workingHours = cms.contact?.workingHours || cms.footer?.workingHours || '08:30 - 22:00 hàng ngày';

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const suggestedMessage = template
    ? `Xin chào Nhà Có Tiệc, mình muốn đặt mẫu thiệp "${template.name}" (${formatCurrency(template.price)}).`
    : 'Xin chào Nhà Có Tiệc, mình muốn được tư vấn và đặt thiệp cưới online.';

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(zaloPhone.replace(/\s+/g, ''));
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(suggestedMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  return (
    <div
      className={`bg-surface-card rounded-2xl border border-border-delicate w-full overflow-hidden flex flex-col ${
        isModal ? 'shadow-2xl max-w-md max-h-[92vh]' : 'shadow-lg max-w-lg mx-auto'
      }`}
    >
      {/* Header */}
      <div className="p-5 bg-[#4a0d11] text-white flex items-center justify-between border-b border-rose-950/40 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gold-foil shrink-0">
            <Icon name="chat" className="text-[22px]" />
          </div>
          <div className="min-w-0">
            <span className="font-label-caps text-[10px] text-rose-200 tracking-wider uppercase font-bold block">
              Liên hệ đặt thiệp qua Zalo
            </span>
            <h2 className="font-serif text-lg font-bold text-white truncate">
              {cms.footer?.brandName || 'Nhà Có Tiệc'}
            </h2>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            type="button"
            aria-label="Đóng"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-4 overflow-y-auto text-xs text-deep-espresso">
        {/* Selected Template Summary */}
        {template && (
          <div className="p-3 rounded-xl bg-surface-subtle border border-border-delicate flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={template.thumbnailUrl}
                alt={template.name}
                className="w-12 h-16 object-cover rounded-lg border border-border-delicate shadow-2xs shrink-0"
                style={{ objectPosition: template.thumbnailPosition || 'center 30%' }}
              />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-burgundy-wine block">
                  Mẫu bạn đã chọn
                </span>
                <h3 className="font-serif text-sm font-bold text-deep-espresso line-clamp-2 leading-snug">
                  {template.name}
                </h3>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[10px] text-text-muted block">Giá mẫu</span>
              <span className="font-serif text-base font-bold text-burgundy-wine">
                {formatCurrency(template.price)}
              </span>
            </div>
          </div>
        )}

        {/* Zalo Contact Highlight Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-surface-cream to-surface-subtle/80 border border-gold-foil/35 flex flex-col items-center text-center gap-2.5">
          <div className="w-12 h-12 rounded-2xl bg-[#0068FF] text-white flex items-center justify-center shadow-md font-bold text-sm tracking-tight select-none">
            Zalo
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-serif text-base font-bold text-deep-espresso">
              {zaloDisplayName}
            </span>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs">
              Vui lòng nhắn tin trực tiếp qua Zalo để đội ngũ Nhà Có Tiệc tư vấn, tiếp nhận thông tin cưới và hoàn thiện thiệp nhanh chóng.
            </p>
          </div>

          <div className="w-full mt-1 p-3 rounded-xl bg-surface-card border border-border-delicate flex items-center justify-between gap-2">
            <div className="text-left min-w-0">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-text-muted block">
                Số Zalo liên hệ
              </span>
              <span className="font-mono text-base font-bold text-burgundy-wine tracking-wide">
                {zaloPhone}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyPhone}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1 border transition-colors shrink-0 ${
                copiedPhone
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-surface-subtle hover:bg-surface-container-high text-deep-espresso border-border-delicate'
              }`}
            >
              <Icon name={copiedPhone ? 'check' : 'content_copy'} className="text-[14px]" />
              <span>{copiedPhone ? 'Đã chép' : 'Sao chép'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
            <Icon name="schedule" className="text-[14px] text-gold-foil shrink-0" />
            <span>Hỗ trợ: {workingHours}</span>
          </div>
        </div>

        {/* Template quick message copy */}
        {template && (
          <div className="p-3 rounded-xl bg-surface-subtle/60 border border-border-delicate flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-deep-espresso">
                Tin nhắn gợi ý gửi qua Zalo:
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className={`text-[11px] font-semibold flex items-center gap-1 transition-colors shrink-0 ${
                  copiedMessage ? 'text-emerald-700' : 'text-burgundy-wine hover:text-[#851622]'
                }`}
              >
                <Icon name={copiedMessage ? 'check' : 'content_copy'} className="text-[14px]" />
                <span>{copiedMessage ? 'Đã sao chép' : 'Sao chép nội dung'}</span>
              </button>
            </div>
            <p className="text-[11px] text-text-muted italic bg-surface-card rounded-lg px-3 py-2 border border-border-delicate/70 leading-relaxed">
              &ldquo;{suggestedMessage}&rdquo;
            </p>
          </div>
        )}

        {/* Primary CTA */}
        <div className="flex flex-col gap-2 pt-1">
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-rose-950/20 active:scale-95 transition-all"
          >
            <Icon name="chat" className="text-[19px]" />
            <span>Nhắn tin Zalo Nhà Có Tiệc ngay</span>
          </a>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-full h-10 rounded-full border border-border-delicate text-deep-espresso hover:bg-surface-subtle text-xs font-medium transition-colors"
            >
              Đóng
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface ZaloContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  template?: Template | null;
}

export const ZaloContactModal: React.FC<ZaloContactModalProps> = ({
  isOpen,
  onClose,
  template,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Liên hệ Zalo Nhà Có Tiệc"
    >
      <div
        className="w-full max-w-md my-auto animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <ZaloContactCard template={template} onClose={onClose} isModal />
      </div>
    </div>
  );
};
