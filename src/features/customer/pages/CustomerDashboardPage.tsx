import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../../components/common/Icon';
import { useOrders, getLastCustomerOrderId } from '../../../mocks/orderStore';
import { useAuth } from '../../../mocks/authStore';
import { useZaloSupportUrl } from '../../../mocks/cmsStore';
import {
  getTemplateById,
  getTemplateBySlug,
  resolveTemplateForOrder,
  resolveOrderThumbnail,
  useTemplates,
} from '../../../mocks/templateStore';
import { Order } from '../../../types/order';
import { formatCurrency } from '../../../utils/formatters';

export const CustomerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const zaloUrl = useZaloSupportUrl();
  const allOrders = useOrders();
  const allTemplates = useTemplates();
  const lastOrderId = getLastCustomerOrderId();

  const [copiedLink, setCopiedLink] = useState(false);

  // Resolve selected template entries belonging to this customer
  const customerTemplates = useMemo(() => {
    let list: Order[] = [];

    if (user) {
      list = allOrders.filter(
        (o) =>
          (o.userId && o.userId === user.id) ||
          (user.email && o.customerEmail && o.customerEmail.toLowerCase() === user.email.toLowerCase()) ||
          (user.phone && o.customerPhone && o.customerPhone === user.phone)
      );
    }

    if (list.length === 0 && lastOrderId) {
      const last = allOrders.find((o) => o.id === lastOrderId);
      if (last) {
        list = allOrders.filter(
          (o) =>
            o.id === lastOrderId ||
            (last.customerPhone && o.customerPhone === last.customerPhone) ||
            (last.customerEmail && o.customerEmail && o.customerEmail.toLowerCase() === last.customerEmail.toLowerCase())
        );
      }
    }

    if (list.length === 0 && user?.email === 'minhanh.wedding@gmail.com') {
      list = allOrders.slice(0, 2);
    }

    if (list.length === 0 && allOrders.length > 0) {
      list = allOrders;
    }

    return list;
  }, [allOrders, user, lastOrderId]);

  const [selectedId, setSelectedId] = useState<string>(() => lastOrderId || '');

  useEffect(() => {
    if (customerTemplates.length > 0) {
      if (!selectedId || !customerTemplates.some((o) => o.id === selectedId)) {
        setSelectedId(customerTemplates[0].id);
      }
    }
  }, [customerTemplates, selectedId]);

  const activeEntry = useMemo(() => {
    if (selectedId) {
      const found = customerTemplates.find((o) => o.id === selectedId);
      if (found) return found;
    }
    return customerTemplates[0] || null;
  }, [customerTemplates, selectedId]);

  const matchedTpl = activeEntry
    ? resolveTemplateForOrder(activeEntry.templateId, activeEntry.templateName, allTemplates)
    : undefined;
  const selectedTemplate = activeEntry
    ? matchedTpl ||
      (activeEntry.templateId
        ? getTemplateById(activeEntry.templateId) || getTemplateBySlug(activeEntry.templateId)
        : undefined) ||
      allTemplates.find((t) => t.id === activeEntry.templateId || t.name === activeEntry.templateName) ||
      allTemplates[0]
    : undefined;

  const effectiveThumbnail = activeEntry
    ? resolveOrderThumbnail(selectedTemplate, activeEntry.templateThumbnail)
    : '';

  const isInvitationReady = Boolean(
    activeEntry && activeEntry.orderStatus === 'completed' && activeEntry.invitationUrl
  );
  const templateDemoUrl = selectedTemplate?.previewUrl || '';

  const handleCopyLink = () => {
    if (navigator.clipboard && activeEntry?.invitationUrl) {
      navigator.clipboard.writeText(activeEntry.invitationUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Empty State: No template selected yet
  if (!activeEntry || customerTemplates.length === 0) {
    return (
      <div className="flex flex-col w-full text-deep-espresso px-4 py-12 items-center text-center pb-16">
        <div className="w-16 h-16 rounded-2xl bg-burgundy-wine/10 text-burgundy-wine flex items-center justify-center shadow-xs mb-4 border border-burgundy-wine/15">
          <Icon name="mark_email_unread" className="text-3xl text-burgundy-wine" />
        </div>

        <h1 className="font-playfair text-2xl font-bold text-deep-espresso leading-tight mb-2">
          Bạn chưa chọn mẫu thiệp nào
        </h1>
        <p className="text-xs sm:text-sm text-text-muted max-w-sm mb-7 leading-relaxed">
          Hãy khám phá bộ sưu tập thiệp cưới của Nhà Có Tiệc và chọn thiết kế mà hai bạn yêu thích nhất nhé!
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <Link
            to="/mau-thiep"
            className="h-11 w-full sm:w-auto px-7 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
          >
            <Icon name="favorite" className="text-base" />
            <span>Xem mẫu thiệp cưới</span>
          </Link>
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 w-full sm:w-auto px-6 rounded-full border border-border-delicate bg-surface-card hover:bg-surface-subtle text-deep-espresso font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs transition-all"
          >
            <Icon name="chat" className="text-base text-burgundy-wine" />
            <span>Liên hệ qua Zalo</span>
          </a>
        </div>
      </div>
    );
  }

  const displayTemplateName = selectedTemplate?.name || activeEntry.templateName || 'Mẫu thiệp cưới';
  const displayPrice = activeEntry.price || selectedTemplate?.price || 79000;

  return (
    <div className="flex flex-col w-full text-deep-espresso px-4 py-5 gap-4 pb-16">
      {/* Selector when customer has multiple templates */}
      {customerTemplates.length > 1 && (
        <div className="bg-surface-card rounded-2xl p-4 shadow-xs border border-border-delicate flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-sm font-bold text-deep-espresso flex items-center gap-1.5">
              <Icon name="layers" className="text-[18px] text-burgundy-wine" />
              <span>Mẫu đã chọn ({customerTemplates.length})</span>
            </h3>
            <Link
              to="/mau-thiep"
              className="inline-flex items-center gap-1 text-xs text-burgundy-wine font-semibold hover:underline shrink-0"
            >
              <Icon name="add" className="text-[15px]" />
              <span>Chọn thêm</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {customerTemplates.map((entry, idx) => {
              const isSelected = entry.id === activeEntry.id;
              const tpl = resolveTemplateForOrder(entry.templateId, entry.templateName, allTemplates);
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                    isSelected
                      ? 'bg-burgundy-wine text-white shadow-xs'
                      : 'bg-surface-subtle text-deep-espresso border border-border-delicate hover:bg-surface-card'
                  }`}
                >
                  <Icon name={isSelected ? 'check_circle' : 'style'} className="text-[15px]" />
                  <span>{tpl?.name || `Mẫu ${idx + 1}`}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Template Showcase Card */}
      <section className="bg-surface-card rounded-2xl p-5 shadow-xs border border-border-delicate flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-delicate gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-burgundy-wine/10 text-burgundy-wine flex items-center justify-center flex-shrink-0">
              <Icon name="favorite" className="text-[22px]" />
            </div>
            <div className="min-w-0">
              <span className="font-label-caps text-[9px] uppercase tracking-wider font-bold text-burgundy-wine block">
                Thiệp cưới của bạn
              </span>
              <h1 className="font-serif text-base font-bold text-deep-espresso truncate">
                Mẫu khách đã chọn
              </h1>
            </div>
          </div>

          <Link
            to="/mau-thiep"
            className="text-[11px] font-semibold text-burgundy-wine hover:underline shrink-0 flex items-center gap-0.5"
          >
            <span>Đổi / xem thêm</span>
            <Icon name="chevron_right" className="text-[15px]" />
          </Link>
        </div>

        {/* Phone Frame Mockup */}
        <div className="relative rounded-2xl bg-surface-cream p-5 flex flex-col items-center border border-border-delicate">
          <div
            className="relative w-full max-w-[220px] sm:max-w-[235px] rounded-[34px] bg-[#181513] p-2 shadow-xl border-2 border-gold-foil/40 flex flex-col"
            style={{ aspectRatio: '9 / 19.5' }}
          >
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-[#181513] rounded-full z-20 flex items-center justify-center pointer-events-none shadow-sm border border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-black/70 mr-1.5" />
              <div className="w-1 h-1 rounded-full bg-[#1c2d42]/70" />
            </div>
            <div className="w-full h-full rounded-[26px] overflow-hidden relative bg-surface-cream flex flex-col justify-between">
              <div className="w-full pt-5 pb-1.5 px-2.5 flex items-center justify-center gap-1.5 bg-surface-cream border-b border-border-delicate/70 shrink-0 z-10 shadow-2xs">
                <img
                  src="/logo.png"
                  alt="Nhà Có Tiệc"
                  className="w-3.5 h-3.5 rounded-full object-cover shadow-xs border border-gold-foil/40 shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="font-playfair text-[11px] sm:text-[12px] font-bold text-deep-espresso tracking-wide">
                  Nhà Có Tiệc
                </span>
              </div>

              <div className="w-full flex-1 min-h-0 overflow-hidden relative bg-surface-subtle flex items-center justify-center">
                <img
                  src={effectiveThumbnail}
                  alt={displayTemplateName}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: selectedTemplate?.thumbnailPosition || 'center 25%' }}
                />
              </div>

              <div className="w-full py-2 flex items-center justify-center bg-surface-cream border-t border-border-delicate/70 shrink-0 z-10">
                <div className="w-16 h-1 rounded-full bg-deep-espresso/25" />
              </div>
            </div>
          </div>

          {/* Template Specifications */}
          <div className="w-full flex flex-col gap-2 mt-4 pt-3 border-t border-border-delicate text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-text-muted shrink-0">Tên mẫu:</span>
              <span className="font-semibold text-deep-espresso text-right">{displayTemplateName}</span>
            </div>
            {selectedTemplate?.style && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-muted shrink-0">Phong cách:</span>
                <span className="font-medium text-deep-espresso text-right">{selectedTemplate.style}</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-text-muted shrink-0">Giá mẫu thiệp:</span>
              <span className="font-serif font-bold text-burgundy-wine">
                {formatCurrency(displayPrice)}
              </span>
            </div>
            {isInvitationReady && activeEntry.invitationUrl && (
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-text-muted shrink-0">Link thiệp riêng:</span>
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-mono text-burgundy-wine font-bold text-[11px] truncate max-w-[160px]">
                    {activeEntry.invitationUrl}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="text-[10px] px-2 py-0.5 rounded bg-surface-subtle hover:bg-surface-cream text-burgundy-wine border border-burgundy-wine/30 font-medium transition-colors shrink-0"
                  >
                    {copiedLink ? 'Đã chép' : 'Chép'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 pt-1">
          {isInvitationReady && activeEntry.invitationUrl ? (
            <a
              href={activeEntry.invitationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99]"
            >
              <Icon name="open_in_new" className="text-[19px]" />
              <span>Mở thiệp cưới của tôi</span>
            </a>
          ) : templateDemoUrl ? (
            <a
              href={templateDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99]"
            >
              <Icon name="visibility" className="text-[19px]" />
              <span>Xem mẫu thiệp đã chọn</span>
            </a>
          ) : null}

          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 rounded-full bg-surface-card hover:bg-surface-subtle text-deep-espresso border border-border-delicate text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
          >
            <Icon name="chat" className="text-[18px] text-burgundy-wine" />
            <span>Liên hệ qua Zalo</span>
          </a>
        </div>
      </section>
    </div>
  );
};
