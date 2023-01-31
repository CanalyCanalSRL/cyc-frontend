import React, { FC } from "react";
import { classNames } from "../../functions";
import Typography from "../Typography";

export interface ModalActionErrorProps {
  className?: string;
  children: React.ReactNode;
}

const ModalError: FC<ModalActionErrorProps> = ({
  className = "",
  children,
}) => {
  if (!children) return <></>;

  return (
    <Typography
      variant="xs"
      weight={700}
      className={classNames("text-center text-red", className)}
    >
      {children}
    </Typography>
  );
};

export default ModalError;
