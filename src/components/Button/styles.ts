import styled from "styled-components";
import { colors } from "../../styles";

type StyleProps = {
  $buttonFor: "restaurant" | "dish" | "modal" | "formFinish";
};

export const Button = styled.button<StyleProps>`
  cursor: pointer;
  padding: 0.8rem 1rem;
  min-height: 2.75rem;
  border: 0;
  border-radius: 0.75rem;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.2;
  transition: background-color 160ms ease, transform 160ms ease,
    box-shadow 160ms ease;

  color: ${({ $buttonFor }) =>
    $buttonFor === "modal" ? colors.pureHearted : colors.white};

  background-color: ${({ $buttonFor }) =>
    $buttonFor === "modal" ? colors.white : colors.pureHearted};

  &:hover {
    background-color: ${({ $buttonFor }) =>
      $buttonFor === "modal" ? colors.flowerBed : "#BD4038"};
    box-shadow: 0 8px 20px rgba(112, 42, 37, 0.18);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  ${({ $buttonFor }) =>
    $buttonFor === "restaurant" &&
    `
      width: fit-content;
      min-width: 9rem;
    `}

  ${({ $buttonFor }) =>
    $buttonFor === "dish" &&
    `
      width: 100%;
    `}
`;
