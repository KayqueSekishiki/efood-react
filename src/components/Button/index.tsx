import * as B from "./styles";
import { Link } from "react-router-dom";

export type Props = {
  text: string;
  buttonFor: "restaurant" | "dish" | "modal" | "formFinish";
  as?: "button" | "link";
  to?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const Button = ({
  text,
  buttonFor,
  as = "button",
  to,
  type = "button",
  onClick,
}: Props) => {
  if (as === "link" && to) {
    return (
      <B.Button as={Link} to={to} $buttonFor={buttonFor} onClick={onClick}>
        {text}
      </B.Button>
    );
  }

  return (
    <B.Button $buttonFor={buttonFor} type={type} onClick={onClick}>
      {text}
    </B.Button>
  );
};

export default Button;
