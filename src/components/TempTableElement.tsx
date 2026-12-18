interface Props {
  children: string;
  className: string;
}

const TempTableElement = ({ children, className }: Props) => {
  return <li className={className}>{children}</li>;
};

export default TempTableElement;
