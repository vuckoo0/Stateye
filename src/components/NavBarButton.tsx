interface Props {
  children: string;
  onClick: () => void;
}

const NavBarButton = ({ children: text, onClick }: Props) => {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      {text}
    </button>
  );
};

export default NavBarButton;
