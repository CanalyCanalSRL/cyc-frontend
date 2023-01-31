import Link from "next/link";
import { useRouter } from "next/router";
import React, { Children } from "react";

const NavLink = ({
  children,
  exact = false,
  activeClassName = "text-high-emphesis",
  ...props
}) => {
  const { asPath } = useRouter();
  const child = Children.only(children);
  const childClassName = child.props.className || "";

  // pages/index.js will be matched via props.href
  // pages/about.js will be matched via props.href
  // pages/[slug].js will be matched via props.as

  const pathname = asPath.split("?")[0].split("#")[0];

  const isActive = exact
    ? (props.as || props.href.pathname || props.href) === pathname
    : pathname.startsWith(props.as || props.href.pathname || props.href);

  const className = isActive
    ? `${childClassName} ${activeClassName}`.trim()
    : childClassName;

  return (
    <Link href={props.href} {...props}>
      {React.cloneElement(child, {
        className: className || null,
      })}
    </Link>
  );
};

export default NavLink;
