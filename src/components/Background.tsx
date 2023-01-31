import { FC } from "react";
import { classNames } from "../functions";

const Background: FC = () => {
  return (
    <div
      className={classNames(
        "absolute inset-0 flex flex-col items-center bg-dark-900/30"
      )}
    >
      <div
        className={classNames("absolute inset-0 w-full h-full z-0 opacity-10")}
      />
    </div>
  );
};

export default Background;
