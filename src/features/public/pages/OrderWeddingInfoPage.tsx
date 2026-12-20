import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Icon } from '../../../components/common/Icon';
import { usePublicTemplates, getTemplateBySlug } from '../../../mocks/templateStore';
import { ZaloContactCard } from '../components/ZaloContactModal';

export const OrderWeddingInfoPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const templates = usePublicTemplates();
  const template = (slug ? getTemplateBySlug(slug) : undefined) || templates.find((t) => t.slug === slug) || null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col gap-6">
      <div>
        <Link
          to={template ? `/mau-thiep/${template.slug}` : '/mau-thiep'}
          className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-deep-espresso font-medium transition-colors"
        >
          <Icon name="arrow_back" className="text-[16px]" />
          <span>{template ? 'Quay lại chi tiết mẫu thiệp' : 'Quay lại Bộ sưu tập mẫu thiệp'}</span>
        </Link>
      </div>

      <ZaloContactCard template={template} />
    </div>
  );
};
