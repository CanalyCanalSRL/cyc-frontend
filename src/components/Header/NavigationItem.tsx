import { Popover, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/outline";
import { useRouter } from "next/router";
import { FC, Fragment, useCallback, useRef } from "react";
import { classNames } from "../../functions";
import useDesktopMediaQuery, {
  useTouchDeviceMediaQuery,
} from "../../hooks/useDesktopMediaQuery";
import Typography from "../Typography";
import { MenuItem, MenuItemLeaf, MenuItemNode } from "./useMenu";

interface NavigationItem {
  node: MenuItem;
  onNavigate?: () => void;
}

export const NavigationItem: FC<NavigationItem> = ({ node, onNavigate }) => {
  const router = useRouter();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isDesktop = useDesktopMediaQuery();
  const touchDevice = useTouchDeviceMediaQuery();

  const handleToggle = useCallback((open, type) => {
    if (!open && type === "enter") {
      buttonRef?.current?.click();
    } else if (open && type === "leave") {
      buttonRef?.current?.click();
    }
  }, []);

  if (node && node.hasOwnProperty("link")) {
    const { link } = node as MenuItemLeaf;
    return (
      <Typography
        onClick={() => {
          router.push(link);
          onNavigate?.();
        }}
        weight={700}
        variant="base"
        className={classNames(
          router.asPath === link ? "text-white" : "",
          node.color ? `text-${node.color}` : "",
          "hover:text-white font-bold py-5 px-2 rounded flex gap-3"
        )}
      >
        {!isDesktop && node.icon}
        {node.title}
      </Typography>
    );
  }

  return (
    <Popover key={node.key} className="relative flex">
      {({ open }) => (
        <div
          {...(!touchDevice && {
            onMouseEnter: () => handleToggle(open, "enter"),
            onMouseLeave: () => handleToggle(open, "leave"),
          })}
        >
          <Popover.Button ref={buttonRef}>
            <Typography
              weight={700}
              variant="base"
              className={classNames(
                open ? "text-white" : "",
                "font-bold py-5 px-2 rounded flex gap-3 items-center"
              )}
            >
              {!isDesktop && node.icon}
              {node.title}
              <ChevronDownIcon strokeWidth={5} width={12} />
            </Typography>
          </Popover.Button>
          {node.hasOwnProperty("items") && (
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Popover.Panel className="z-10 absolute w-40 translate-y-[-8px] translate-x-[-8px]">
                <div
                  className={classNames(
                    "shadow-md shadow-black/40 border border-dark-700 rounded overflow-hidden",
                    !touchDevice
                      ? "backdrop-blur-fallback before:z-[-1] before:rounded before:absolute before:w-full before:h-full before:content-[''] before:backdrop-blur-[20px] bg-dark-700 "
                      : "bg-dark-800 inset-0"
                  )}
                >
                  {(node as MenuItemNode).items.map((leaf) => (
                    <Typography
                      variant="sm"
                      weight={700}
                      key={leaf.key}
                      onClick={() => {
                        router
                          .push(leaf.link)
                          .then(() => buttonRef?.current?.click());
                        onNavigate?.();
                      }}
                      className="relative px-3 py-2 m-1 rounded-lg hover:cursor-pointer hover:text-white hover:bg-white/10"
                    >
                      {leaf.title}
                    </Typography>
                  ))}
                </div>
              </Popover.Panel>
            </Transition>
          )}
        </div>
      )}
    </Popover>
  );
};
