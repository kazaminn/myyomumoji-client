import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { type VariantProps, tv } from '@/libs/tv';

/**
 * UIコンポーネント標準テンプレ（dumb UI）
 * - React Aria Components を薄くラップ
 * - スタイルは tv() で base/variants/defaultVariants を定義
 * - className は tv() に差し込み（clsx禁止）
 * - 状態（hover/pressed等）は極力 Tailwind pseudo で表現（renderPropsは使わない）
 * - UI文字列は持たない（ハードコードしない）
 */

const buttonVariants = tv({
  base: 'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none disabled:opacity-50',
  variants: {
    variant: {
      primary:
        'bg-primary text-nord4 focus:ring-primary hover:opacity-90 active:scale-95',
      secondary:
        'border-border-main text-fg-body hover:bg-bg-sub focus:ring-primary border-2 bg-transparent active:scale-95',
      ghost: 'text-fg-body hover:bg-bg-sub bg-transparent',
      link: 'text-fg-body hover:text-primary underline-offset-4 hover:underline',
    },
    size: {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
      icon: 'h-8 w-8 p-1',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-50',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends AriaButtonProps, ButtonVariants {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant,
  size,
  icon,
  children,
  ...props
}) => {
  return (
    <AriaButton
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children && <span>{children}</span>}
    </AriaButton>
  );
};
