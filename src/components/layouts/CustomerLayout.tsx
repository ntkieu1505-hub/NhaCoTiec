import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '../common/Icon';
import { useZaloSupportUrl, useCmsContent, getEffectiveHotline } from '../../mocks/cmsStore';
import { useAuth } from '../../mocks/authStore';
import { ZaloChatWidget } from '../ZaloChatWidget';

export const CustomerLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cms = useCmsContent();
  const zaloUrl = useZaloSupportUrl();
  const displayHotline = getEffectiveHotline(cms);
  const { user, logout } = useAuth();

  const isAccountTab = location.pathname.includes('/thong-tin-dang-nhap');

  const displayName =
    user?.name || (user?.email ? user.email.split('@')[0] : 'Khách hàng');

  const avatarInitials = React.useMemo(() => {
    if (displayName) {
      const words = displayName.trim().split(/\s+/);
      if (words.length >= 2) {
        return (words[0][0] + words[words.length - 1][0]).toUpperCase();
      }
      return displayName.slice(0, 2).toUpperCase();
    }
    return 'KH';
  }, [displayName]);

  return (
    <div className="bg-surface-cream text-on-surface antialiased min-h-screen flex flex-col selection:bg-burgundy-wine selection:text-white">
      {/* 1. Header - Burgundy Wine (#6D141A) */}
      <header className="sticky top-0 z-50 bg-[#6D141A] text-[#FDF8EB] px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between shadow-md border-b border-white/15">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
            <img
              src="/logo.png"
              alt="Nhà Có Tiệc Logo"
              loading="eager"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.retried) {
                  img.dataset.retried = '1';
                  img.src = '/logo.png?v=' + Date.now();
                }
              }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shadow-xs border border-white/20 group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="flex items-center font-playfair text-[16px] sm:text-[18px] md:text-[20px] font-bold tracking-[0.01em] text-[#FDF8EB] leading-none">
              <span>Nhà Có Tiệc</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* Zalo Support Button */}
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FDF8EB] text-xs font-semibold backdrop-blur-xs border border-white/20 transition-colors shadow-2xs"
            title="Nhắn tin hỗ trợ qua Zalo"
          >
            <Icon name="chat" className="text-[14px] text-amber-200" />
            <span className="text-[11px] sm:text-xs">Hỗ trợ</span>
          </a>

          <Link
            to="/"
            className="p-1 text-white hover:text-white/80 transition-colors flex items-center justify-center text-xs ml-1"
            title="Về Trang chủ"
          >
            <Icon name="home" className="text-[20px]" />
          </Link>

          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/', { replace: true });
            }}
            className="p-1 text-white hover:text-rose-200 transition-colors flex items-center justify-center text-xs ml-0.5"
            title="Đăng xuất khỏi Cổng Khách Hàng"
          >
            <Icon name="logout" className="text-[19px]" />
          </button>
        </div>
      </header>

      {/* 2. Profile Summary + 2-Tab Navigation: Mẫu đã chọn & Thông tin đăng nhập */}
      <div className="w-full max-w-xl mx-auto">
        <div className="bg-gradient-to-r from-burgundy-wine/10 via-surface-cream to-burgundy-wine/5 border-b border-border-delicate/80 px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full border-2 border-gold-foil/80 p-0.5 shadow-sm bg-surface-card flex items-center justify-center overflow-hidden">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt={displayName} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full rounded-full bg-burgundy-wine text-white flex items-center justify-center font-serif text-sm font-semibold tracking-wider">
                    {avatarInitials}
                  </div>
                )}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] shadow-sm ring-1 ring-white">
                <Icon name="person" className="text-[10px]" />
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="font-headline-sm text-[15px] font-serif font-semibold text-deep-espresso leading-tight truncate">
                {displayName}
              </h2>
              <span className="text-[11px] text-text-muted mt-0.5 truncate">
                {user?.email || 'Tài khoản khách hàng'}
              </span>
            </div>
          </div>

          <Link
            to="/dashboard/thong-tin-dang-nhap"
            aria-label="Thông tin đăng nhập"
            title="Thông tin đăng nhập"
            className="w-9 h-9 rounded-full bg-surface-card hover:bg-surface-subtle text-deep-espresso border border-border-delicate flex items-center justify-center shadow-sm transition-colors flex-shrink-0 ml-2"
          >
            <Icon name="settings" className="text-[19px] text-burgundy-wine" />
          </Link>
        </div>

        {/* Clean 2-tab bar */}
        <nav className="grid grid-cols-2 gap-2 px-4 py-2.5 bg-surface-cream border-b border-border-delicate">
          <Link
            to="/dashboard"
            className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              !isAccountTab
                ? 'bg-burgundy-wine text-white shadow-xs'
                : 'bg-surface-card text-deep-espresso border border-border-delicate hover:bg-surface-subtle'
            }`}
          >
            <Icon name="favorite" className="text-[16px]" />
            <span className="truncate">Mẫu đã chọn</span>
          </Link>
          <Link
            to="/dashboard/thong-tin-dang-nhap"
            className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              isAccountTab
                ? 'bg-burgundy-wine text-white shadow-xs'
                : 'bg-surface-card text-deep-espresso border border-border-delicate hover:bg-surface-subtle'
            }`}
          >
            <Icon name="manage_accounts" className="text-[16px]" />
            <span className="truncate">Thông tin đăng nhập</span>
          </Link>
        </nav>
      </div>

      {/* 3. Main Outlet Container */}
      <main className="flex-1 w-full max-w-xl mx-auto flex flex-col">
        <Outlet />
      </main>

      {/* Bottom Footer note */}
      <div className="max-w-xl mx-auto w-full py-4 text-center text-xs text-text-muted">
        <span>
          Cổng Khách Hàng {cms.footer?.brandName || 'Nhà Có Tiệc'} • Hotline kỹ thuật:{' '}
          <a
            href={`tel:${displayHotline.replace(/\s+/g, '')}`}
            className="font-semibold text-deep-espresso hover:text-burgundy-wine underline"
          >
            {displayHotline}
          </a>
        </span>
      </div>

      {/* Floating Zalo Chat Box */}
      <ZaloChatWidget />
    </div>
  );
};
