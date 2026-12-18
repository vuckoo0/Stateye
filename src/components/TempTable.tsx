import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  header: string;
  className: string;
}

const TempTable = ({ children, header, className }: Props) => {
  return (
    <>
      <h3 className={className}>{header}</h3>
      <ul className={className}>{children}</ul>
    </>
  );
};

export default TempTable;
