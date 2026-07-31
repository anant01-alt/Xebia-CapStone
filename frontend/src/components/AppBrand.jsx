import { Link } from "react-router-dom";
import { LogoMark } from "./AppIcons.jsx";

const AppBrand = ({
  as: Component = "div",
  to,
  compact = false,
  subtitle = "AI Fitness Coach",
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  logoClassName = "",
  onClick,
}) => {
  const content = (
    <>
      <LogoMark className={`h-11 w-11 shrink-0 ${logoClassName}`.trim()} />
      {!compact ? (
        <div className="min-w-0">
          <p
            className={`truncate text-lg font-bold tracking-[0.15em] text-[var(--app-text)] ${titleClassName}`.trim()}
          >
            FORGE AI
          </p>
          <p
            className={`truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--app-text-secondary)] ${subtitleClassName}`.trim()}
          >
            {subtitle}
          </p>
        </div>
      ) : null}
    </>
  );

  const classes = `flex items-center gap-3 text-left ${className}`.trim();

  if (Component === Link || to) {
    return (
      <Link to={to || "/"} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <Component className={classes} onClick={onClick}>
      {content}
    </Component>
  );
};

export default AppBrand;
