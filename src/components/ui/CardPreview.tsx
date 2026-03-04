import { MeishiCard, type MeishiCardProps } from "./MeishiCard";

interface CardPreviewProps extends MeishiCardProps {
  /** html2canvas 等で参照するための ref callback */
  cardRef?: React.Ref<HTMLDivElement>;
}

export function CardPreview({ cardRef, ...cardProps }: CardPreviewProps) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-main bg-gradient-to-br from-surface to-base p-7 md:min-h-[340px] md:p-10">
      <div ref={cardRef}>
        <MeishiCard {...cardProps} />
      </div>
    </div>
  );
}
