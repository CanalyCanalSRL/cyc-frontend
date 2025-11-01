// src/components/ui/Typography.tsx
import React from "react";
import { classNames } from "../functions/styling";

export type TypographyWeight = 400 | 500 | 700;

const WEIGHTS: Record<TypographyWeight, string> = {
  400: "font-normal",
  500: "font-medium",
  700: "font-bold",
};

export type TypographyVariant =
  | "hero"
  | "h1"
  | "h2"
  | "h3"
  | "lg"
  | "base"
  | "sm"
  | "xs"
  | "xxs";

const VARIANTS: Record<TypographyVariant, string> = {
  hero: "text-hero leading-[4rem]",
  h1: "text-4xl leading-[46px]",
  h2: "text-3xl tracking-[-0.02em]",
  h3: "text-2xl leading-7 tracking-[-0.01em]",
  lg: "text-lg leading-6",
  base: "text-base leading-5",
  sm: "text-sm leading-5",
  xs: "text-xs leading-4",
  xxs: "text-[0.625rem] leading-[1.2]",
};

// ─────────────────────────────────────────────────────────
// Componente polimórfico
// ─────────────────────────────────────────────────────────
type TypographyOwnProps = {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  clickable?: boolean;
  className?: string;
  children?: React.ReactNode;
};

// C = tipo de elemento que quiero renderizar: "p" | "h1" | "span" | "a" ...
type TypographyProps<C extends React.ElementType> = TypographyOwnProps &
  Omit<React.ComponentPropsWithoutRef<C>, keyof TypographyOwnProps | "as"> & {
    as?: C;
  };

type TypographyComponent = <C extends React.ElementType = "div">(
  props: TypographyProps<C> & { ref?: React.Ref<Element> }
) => React.ReactElement | null;

export const Typography = React.forwardRef(function Typography<
  C extends React.ElementType = "div"
>(
  {
    as,
    variant = "base",
    weight = 400,
    clickable = false,
    className = "",
    children,
    ...rest
  }: TypographyProps<C>,
  ref: React.Ref<Element>
) {
  // si no me pasan `as`, renderizo un div
  const Component = (as || "div") as React.ElementType;

  return (
    <Component
      ref={ref}
      className={classNames(
        VARIANTS[variant],
        WEIGHTS[weight],
        clickable ? "cursor-pointer select-none" : "",
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as TypographyComponent;
