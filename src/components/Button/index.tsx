import React from "react";
import { classNames } from "../../functions";

const SIZE = {
  xs: "px-2 py-1 text-xs",
  sm: "px-4 py-2 text-base",
  default: "px-4 py-3 text-base",
  lg: "px-6 py-4 text-base",
  none: "p-0 text-base",
};

const FILLED = {
  default: "bg-transparent opacity-80 hover:opacity-100",
  red: "bg-red bg-opacity-80 w-full rounded text-high-emphesis hover:bg-opacity-100 disabled:bg-opacity-80",
  "caribbean-green":
    "bg-caribbean-green bg-opacity-80 w-full rounded text-high-emphesis hover:bg-opacity-100 disabled:bg-opacity-80",
  "light-purple":
    "bg-gradient-to-r from-light-purple to-purple w-full rounded text-high-emphesis opacity-80 hover:opacity-100 disabled:bg-opacity-80",
  gray: "border rounded shadow-sm focus:ring-2 focus:ring-offset-2 bg-dark-700 bg-opacity-80 w-full text-primary border-dark-800 hover:bg-opacity-100 focus:ring-offset-dark-700 focus:ring-dark-800 disabled:bg-opacity-80",
  green:
    "bg-green bg-opacity-80 w-full rounded text-high-emphesis hover:bg-opacity-100 disabled:bg-opacity-80",
  gradient:
    "w-full text-high-emphesis bg-gradient-to-r from-caribbean-green to-purple opacity-80 hover:opacity-100 disabled:bg-opacity-80",
  blue: "bg-blue",
  orange: "bg-orange",
};

const OUTLINED = {
  default: "bg-transparent opacity-80 hover:opacity-100",
  red: "bg-red bg-opacity-20 outline-red rounded text-red hover:bg-opacity-40 disabled:bg-opacity-20",
  "caribbean-green":
    "bg-caribbean-green bg-opacity-20 outline-caribbean-green rounded text-caribbean-green hover:bg-opacity-40 disabled:bg-opacity-20",
  "light-purple":
    "bg-light-purple bg-opacity-20 outline-light-purple rounded text-light-purple hover:bg-opacity-40 disabled:bg-opacity-20",
  gray: "bg-dark-700 bg-opacity-20 outline-gray rounded text-gray hover:bg-opacity-40 disabled:bg-opacity-20",
  green:
    "bg-green bg-opacity-20 border border-green rounded text-green hover:bg-opacity-40 disabled:bg-opacity-20",
  gradient:
    "border border-transparent border-gradient-r-caribbean-green-light-purple-dark-900 opacity-80 hover:opacity-100 disabled:bg-opacity-20",
  blue: "border-blue hover:bg-blue/10 active:bg-blue/20 text-blue focus:bg-blue/10",
  orange: "border-2 border-orange",
};

const EMPTY = {
  default:
    "bg-transparent hover:brightness-[90%] focus:brightness-[90%] active:brightness-[80%] disabled:pointer-events-none disabled:opacity-40",
  blue: "text-blue",
  red: "text-red",
  pink: "text-pink",
  purple: "text-purple",
  gray: "text-higher-emphesis",
  gradient:
    "!bg-gradient-to-r from-blue to-pink-600 hover:from-blue/80 hover:to-pink-600/80 focus:from-blue/80 focus:to-pink-600/80 active:from-blue/70 active:to-pink-600/70",
};

const LINK = {
  default:
    "text-primary hover:text-high-emphesis focus:text-high-emphesis whitespace-nowrap focus:ring-0",
  "caribbean-green":
    "text-caribbean-green text-opacity-80 hover:text-opacity-100 focus:text-opacity-100 whitespace-nowrap focus:ring-0",
};

const VARIANT = {
  outlined: OUTLINED,
  filled: FILLED,
  empty: EMPTY,
  link: LINK,
};

export type ButtonColor =
  | "caribbean-green"
  | "light-purple"
  | "gradient"
  | "gray"
  | "default"
  | "red"
  | "green"
  | "blue"
  | "orange";

export type ButtonSize = "xs" | "sm" | "lg" | "default" | "none";

export type ButtonVariant = "outlined" | "filled" | "empty" | "link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: ButtonColor;
  size?: ButtonSize;
  variant?: ButtonVariant;
  ref?: React.Ref<HTMLButtonElement>;
  fullWidth?: boolean;
  loading?: boolean;
}

function Button({
  children,
  className = undefined,
  color = "default",
  size = "default",
  variant = "filled",
  ...rest
}: ButtonProps): JSX.Element {
  return (
    <button
      className={classNames(
        VARIANT[variant][color],
        variant !== "empty" && SIZE[size],
        "rounded disabled:cursor-not-allowed focus:outline-none",
        // 'rounded focus:outline-none focus:ring disabled:opacity-50 disabled:cursor-not-allowed font-medium',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;

export function ButtonConfirmed({
  confirmed,
  disabled,
  ...rest
}: { confirmed?: boolean; disabled?: boolean } & ButtonProps) {
  if (confirmed) {
    return (
      <Button
        variant="outlined"
        color="green"
        size="lg"
        className={classNames(
          disabled && "cursor-not-allowed",
          "border opacity-50"
        )}
        disabled={disabled}
        {...rest}
      />
    );
  } else {
    return (
      <Button
        color={disabled ? "gray" : "gradient"}
        size="lg"
        disabled={disabled}
        {...rest}
      />
    );
  }
}

export function ButtonError({
  error,
  disabled,
  ...rest
}: {
  error?: boolean;
  disabled?: boolean;
} & ButtonProps) {
  if (error) {
    return <Button color="red" size="lg" {...rest} />;
  } else {
    return (
      <Button
        color={disabled ? "gray" : "gradient"}
        disabled={disabled}
        size="lg"
        {...rest}
      />
    );
  }
}
