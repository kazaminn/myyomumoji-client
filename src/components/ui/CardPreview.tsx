import { MeishiCard, type MeishiCardProps } from './MeishiCard';

interface CardPreviewProps extends MeishiCardProps {
  /** html2canvas 等で参照するための ref callback */
  cardRef?: React.Ref<HTMLDivElement>;
}

export function CardPreview({ cardRef, ...cardProps }: CardPreviewProps) {
  return (
    <div className="flex min-h-70 items-center justify-center rounded-2xl border border-main bg-linear-to-br from-surface to-base p-7 md:min-h-85 md:p-10">
      <div ref={cardRef}>
        <MeishiCard {...cardProps} />
      </div>
    </div>
  );
}
