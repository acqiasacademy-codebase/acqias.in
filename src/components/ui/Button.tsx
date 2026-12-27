import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ComponentType,
  ReactNode,
} from "react";
import { cx } from "@/utils/cx";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "medium" | "small";
type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

type SharedButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  children?: ReactNode;
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & SharedButtonProps;
export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & SharedButtonProps;

const baseClass =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-sans text-sm font-semibold transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-600 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none";

const sizeClasses: Record<ButtonSize, string> = {
  medium: "h-9 px-3",
  small: "h-8 px-2.5",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border border-transparent bg-accent-600 text-white hover:bg-accent-700 active:bg-accent-800",
  secondary:
    "border border-border-button-default bg-background-primary-default text-text-primary hover:bg-background-primary-hover active:bg-background-primary-active",
};

function buttonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  iconOnly: boolean,
  className?: string,
) {
  return cx(
    baseClass,
    sizeClasses[size],
    variantClasses[variant],
    iconOnly && (size === "medium" ? "size-9 p-0" : "size-8 p-0"),
    className,
  );
}

function ButtonContent({
  leadingIcon: Leading,
  trailingIcon: Trailing,
  iconOnly,
  children,
}: Pick<SharedButtonProps, "leadingIcon" | "trailingIcon" | "iconOnly" | "children">) {
  return (
    <>
      {Leading ? <Leading aria-hidden className="size-5 shrink-0" /> : null}
      {!iconOnly && children != null ? <span>{children}</span> : null}
      {!iconOnly && Trailing ? <Trailing aria-hidden className="size-5 shrink-0" /> : null}
    </>
  );
}

export function Button({
  variant = "primary",
  size = "medium",
  iconOnly = false,
  leadingIcon,
  trailingIcon,
  children,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={buttonClassName(variant, size, iconOnly, className)}
    >
      <ButtonContent
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        iconOnly={iconOnly}
      >
        {children}
      </ButtonContent>
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "medium",
  iconOnly = false,
  leadingIcon,
  trailingIcon,
  children,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a {...props} className={buttonClassName(variant, size, iconOnly, className)}>
      <ButtonContent
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        iconOnly={iconOnly}
      >
        {children}
      </ButtonContent>
    </a>
  );
}
