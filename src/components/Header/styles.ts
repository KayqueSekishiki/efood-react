import styled from "styled-components";

import backgroundHeader from "../../assets/backgroundHeader.svg";
import { breakpoints, colors, shadows } from "../../styles";

type HeaderProps = {
  $headerFor: "home" | "perfil";
};

export const Container = styled.header<HeaderProps>`
  position: relative;
  display: flex;
  justify-content: center;
  min-height: ${(props) => (props.$headerFor === "home" ? "31rem" : "7.5rem")};
  padding: ${(props) =>
    props.$headerFor === "home" ? "3rem 1.5rem" : "1rem 1.5rem"};
  background-color: ${(props) =>
    props.$headerFor === "home" ? colors.gray : colors.white};
  background-image: ${(props) =>
    props.$headerFor === "home"
      ? `linear-gradient(90deg, rgba(31, 32, 38, .76), rgba(31, 32, 38, .22)), url(${backgroundHeader})`
      : "none"};
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  color: ${(props) =>
    props.$headerFor === "home" ? colors.white : colors.gray};
  box-shadow: ${(props) =>
    props.$headerFor === "perfil" ? shadows.card : "none"};
  z-index: 1;

  .container {
    gap: 1.1rem;
    text-align: center;

    > a img {
      width: 13rem;
      height: auto;
  

    @media (max-width: ${breakpoints.mobile}) {
      > a img {
        width: 10.5rem;
      }
    }
  }
`;

export const HeaderBar = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  width: 100%;

  a {
    display: flex;
    justify-content: center;

    img {
      display: block;
      width: 10rem;
      height: auto;
    }
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: auto 1fr auto;
    gap: 0.5rem;

    button {
      padding: 0.55rem 0.65rem;
      font-size: 0.75rem;
    }

    a img {
      width: 7.5rem;
    }
  }
`;

export const HeaderAction = styled.button<{ $prominent?: boolean }>`
  justify-self: ${(props) => (props.$prominent ? "end" : "start")};
  padding: 0.7rem 1rem;
  border: 0;
  border-radius: 999px;
  background: ${(props) =>
    props.$prominent ? colors.pureHearted : "transparent"};
  color: ${(props) => (props.$prominent ? colors.white : colors.gray)};
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 700;
  transition:
    background 160ms ease,
    transform 160ms ease;

  &:hover {
    background: ${(props) =>
      props.$prominent ? "#BD4038" : "rgba(52, 54, 61, .07)"};
    transform: translateY(-1px);
  }
`;

export const Eyebrow = styled.span`
  color: #ffe2d7;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  max-width: 46rem;
  text-align: center;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  letter-spacing: -0.055em;
  line-height: 1.04;
  text-wrap: balance;

  @media (max-width: ${breakpoints.mobile}) {
    font-size: 2.5rem;
  }
`;
