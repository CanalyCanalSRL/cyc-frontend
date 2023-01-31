import { FC } from "react";
import useDesktopMediaQuery from "../../hooks/useDesktopMediaQuery";
import Desktop from "./Desktop";
import Mobile from "./Mobile";

const Header: FC = () => {
  const isDesktop = useDesktopMediaQuery();
  return <>{isDesktop ? <Desktop /> : <Mobile />}</>;
};

export default Header;
