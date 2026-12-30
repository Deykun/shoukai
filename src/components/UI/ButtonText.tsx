import clsx from "clsx";

import "./ButtonText.scss";

type Props = {
  className?: string;
  size?: "small" | "normal" | "large";
  wrapperClassName?: string;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  canWrap?: boolean;
  isDisabled?: boolean;
  isActive?: boolean;
  isOnLight?: boolean;
  isPromoted?: boolean;
  title?: string;
  label?: string;
  labelPosition?:
    | "left"
    | "right"
    | "bottom"
    | "top"
    | "bottomRight"
    | "bottomLeft";
};

const ButtonText = ({
  className,
  size,
  wrapperClassName,
  children,
  onClick,
  href,
  target,
  rel,
  canWrap = false,
  isDisabled = false,
  isActive = false,
  isOnLight = false,
  isPromoted = false,
  title,
  label,
  labelPosition = "left",
}: Props) => {
  const TagName = href ? "a" : "button";

  return (
    <span
      className={clsx("relative ui-button-text", {
        "ui-button-text--can-wrap": canWrap,
        "ui-button-text--active": isActive,
        "ui-button-text--on-light": isOnLight,
        "ui-button-text--promoted": isPromoted,
        [`ui-button-text--${size}`]: size,
        "ui-tooltip-wrapper": label,
        [`ui-tooltip-wrapper--${size}`]: label && size,
        [wrapperClassName || ""]: wrapperClassName,
      })}
    >
      <TagName
        onClick={onClick}
        disabled={isDisabled}
        className={className}
        title={title}
        href={href}
        target={target}
        rel={rel}
      >
        {children}
        {label && (
          <span
            className={clsx("ui-tooltip", {
              [`ui-tooltip--${labelPosition}`]: labelPosition,
            })}
          >
            {label}
          </span>
        )}
      </TagName>
    </span>
  );
};

export default ButtonText;
