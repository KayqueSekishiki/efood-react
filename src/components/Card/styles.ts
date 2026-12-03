import styled, { css } from "styled-components";
import { breakpoints, colors, shadows } from "../../styles";

/**
 * Props internas do styled-components.
 * O prefixo $ impede que a prop vá para o DOM.
 */
type Props = {
  $listFor: "dish" | "restaurant";
};

const dishStyles = css`
  background-color: ${colors.white};
`;

const restaurantStyles = css`
  background-color: ${colors.white};
`;

const dishImageStyles = css`
  border: 0;
`;

export const Container = styled.div<Props>`
  min-width: 0;
  max-width: 29.5rem;
  overflow: hidden;
  border: 1px solid ${colors.border};
  border-radius: 1.25rem;
  box-shadow: ${shadows.card};
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 44px rgba(42, 35, 31, 0.13);
  }

  ${(props) => props.$listFor === "dish" && dishStyles};
  ${(props) => props.$listFor === "restaurant" && restaurantStyles};

  ${(props) =>
    props.$listFor === "dish" &&
    css`
      display: flex;
      flex-direction: column;
      height: 100%;
    `}
`;

export const ImageContainer = styled.div<Props>`
  min-width: 0;
  width: 100%;
  height: ${(props) =>
    props.$listFor === "restaurant" ? "15rem" : "12rem"};

  position: relative;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  padding: 1rem;

  ${(props) => props.$listFor === "dish" && dishImageStyles};

`;

export const Tags = styled.div`
  max-height: 7%;
  display: flex;
  align-items: start;
  justify-content: flex-end;
  gap: 0.5rem;
`;

export const Tag = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.45rem 0.7rem;
  border-radius: 999px;
  background-color: ${colors.pureHearted};
  color: ${colors.flowerBed};
  box-shadow: 0 4px 12px rgba(35, 26, 23, 0.16);
`;

export const InfosContainer = styled.div<Props>`
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  gap: 0.8rem;

  ${(props) => props.$listFor === "restaurant" && restaurantStyles};
  ${(props) => props.$listFor === "dish" && dishStyles};

  ${(props) =>
    props.$listFor === "restaurant" &&
    css`
      min-height: 14rem;
    `}

  ${(props) =>
    props.$listFor === "dish" &&
    css`
      color: ${colors.gray};
      height: 13rem;

      button {
        margin-top: auto;
      }
    `}

  button {
    margin-top: auto;
  }
`;

export const NameContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${colors.gray};
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.25;
`;

export const RateContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const Description = styled.p<Props>`
  width: 95%;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.45rem;
  color: ${colors.muted};

  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${(props) => (props.$listFor === "dish" ? 3 : 4)};
  overflow: hidden;

  @media (max-width: ${breakpoints.laptop}) {
    width: 100%;
  }
`;
