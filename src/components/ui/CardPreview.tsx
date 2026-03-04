import { MeishiCard, type MeishiCardProps } from './MeishiCard';

interface CardPreviewProps extends MeishiCardProps {
  /** html2canvas 等で参照するための ref callback */
  cardRef?: React.Ref<HTMLDivElement>;
  variant?: 'default' | 'profile';
}

export function CardPreview({
  cardRef,
  variant = 'default',
  ...cardProps
}: CardPreviewProps) {
  const isProfile = variant === 'profile';

  return (
    <div
      className={
        isProfile
          ? 'relative isolate flex items-center justify-center overflow-visible px-0 py-1'
          : 'relative isolate flex min-h-84 items-center justify-center overflow-hidden rounded-[28px] border border-main bg-linear-to-br from-surface via-surface to-base p-5 md:min-h-115 md:p-12'
      }
    >
      {!isProfile && (
        <>
          <div className="absolute inset-x-[12%] top-6 h-28 rounded-full bg-primary/10 blur-3xl md:top-10 md:h-36" />
          <div className="absolute -right-10 bottom-0 h-32 w-32 rounded-full bg-primary/6 blur-3xl md:h-44 md:w-44" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_45%)]" />
        </>
      )}
      <div
        ref={cardRef}
        className={isProfile ? 'relative w-full' : 'relative'}
      >
        <MeishiCard {...cardProps} />
      </div>
    </div>
  );
}
