import styled from "styled-components";
import { colors } from "../../styles";

type StyleProps = {
  $buttonFor: "restaurant" | "dish" | "modal" | "formFinish";
};

export const Button = styled.button<StyleProps>`
  cursor: pointer;
  padding: 0.25rem 0.375rem;
  font-size: 0.875rem;
  font-weight: 700;

  color: ${({ $buttonFor }) =>
    $buttonFor === "restaurant" ? colors.flowerBed : colors.pureHearted};

  background-color: ${({ $buttonFor }) =>
    $buttonFor === "restaurant" ? colors.pureHearted : colors.flowerBed};

  border: none;

  ${({ $buttonFor }) =>
    $buttonFor === "restaurant" &&
    `
      max-width: 10rem;
    `}

  ${({ $buttonFor }) =>
    $buttonFor === "dish" &&
    `
      width: 100%;
    `}
`;
