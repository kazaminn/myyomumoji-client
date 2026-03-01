import { tv } from './tv';

export const focusRing = tv({
  base: 'outline outline-offset-2 outline-focus-ring dark:outline-focus-ring forced-colors:outline-[Highlight]',
  variants: {
    isFocusVisible: {
      false: 'outline-0',
      true: 'outline-2',
    },
  },
});

export const fieldBorderStyles = tv({
  base: 'transition',
  variants: {
    isFocusWithin: {
      false:
        'border-main hover:border-input-focus forced-colors:border-[ButtonBorder]',
      true: 'border-input-focus forced-colors:border-[Highlight]',
    },
    isInvalid: {
      true: 'border-danger forced-colors:border-[Mark]',
    },
    isDisabled: {
      true: 'border-disabled forced-colors:border-[GrayText]',
    },
  },
});

export const fieldGroupStyles = tv({
  extend: focusRing,
  base: 'group box-border flex h-9 items-center overflow-hidden rounded-lg border bg-base transition dark:bg-base forced-colors:bg-[Field]',
  variants: fieldBorderStyles.variants,
});
