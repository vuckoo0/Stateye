import { type MouseEvent } from "react";

interface ButtonProps {
  children: string;
  onClick: (event: MouseEvent) => void;
}

const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={onClick}>
        {children}
      </button>
    </div>
  );
};

export default Button;
