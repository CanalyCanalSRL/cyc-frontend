import Image from "next/image";
import { FC } from "react";
import Container from "../Container";
import NavLink from "../NavLink";
import { NavigationItem } from "./NavigationItem";
import { NAV_CLASS } from "./styles";
import useMenu from "./useMenu";

const HEADER_HEIGHT = 64;

const Desktop: FC = () => {
  const menu = useMenu();

  return (
    <>
      <header className="fixed z-20 hidden w-full lg:block">
        <nav className={NAV_CLASS} style={{ color: "#fff" }}>
          <Container maxWidth="7xl" className="mx-auto">
            <div className="flex items-center justify-between gap-4 px-6">
              <div className="flex gap-4">
                <div className="flex items-center w-10 mt-2">
                  <NavLink href="/">
                    <span className="cursor-pointer">
                      <Image
                        src="/images/logo/ancla.png"
                        alt=""
                        width={100}
                        height={100}
                      />
                    </span>
                  </NavLink>
                </div>
                {menu.map((node) => {
                  return <NavigationItem node={node} key={node.key} />;
                })}
              </div>
            </div>
          </Container>
        </nav>
      </header>
      <div style={{ height: HEADER_HEIGHT, minHeight: HEADER_HEIGHT }} />
    </>
  );
};

export default Desktop;
