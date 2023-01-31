import { ReactNode, useMemo } from "react";

export interface MenuItemLeaf {
  key: string;
  title: string;
  link: string;
  icon?: ReactNode;
  color?: string;
}

export interface MenuItemNode {
  key: string;
  title: string;
  items: MenuItemLeaf[];
  icon?: ReactNode;
  color?: string;
}

export type MenuItem = MenuItemLeaf | MenuItemNode;
export type Menu = MenuItem[];

type UseMenu = () => Menu;
const useMenu: UseMenu = () => {
  return useMemo(() => {
    const items: MenuItem[] = [
      {
        key: "home",
        title: `Inicio`,
        link: "#",
      },
      {
        key: "nosotros",
        title: `Nosotros`,
        link: "#nosotros",
      },
      {
        key: "trabajos",
        title: `Trabajos`,
        items: [
          {
            key: "que-hacemos",
            title: `¿Que trabajos hacemos?`,
            link: "#que-trabajos-hacemos",
          },
          {
            key: "nuestros-trabajos",
            title: "Algunos de nuestros trabajos",
            link: "#nuestros-trabajos",
          },
        ],
      },
      {
        key: "contacto",
        title: `Contacto`,
        link: "#contacto",
      },
    ];
    return items.filter((el) => Object.keys(el).length > 0);
  }, []);
};

export default useMenu;
