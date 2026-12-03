import styled from "styled-components";
import { breakpoints, colors } from "../../styles";

type Props = {
  $backgroundImage: string;
};

export const HeroContainer = styled.div<Props>`
  position: relative;
  isolation: isolate;
  background-image: url(${(props) => props.$backgroundImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 22rem;
  padding: 2.5rem 1.5rem;

  font-size: 1rem;
  color: ${colors.white};

  .container {
    height: 100%;
    align-items: flex-start;
    justify-content: flex-end;
    gap: 0.75rem;
  }

  ::before {
    position: absolute;
    content: "";
    inset: 0;
    background: linear-gradient(180deg, rgba(22, 24, 29, 0.05), rgba(22, 24, 29, 0.76));
    z-index: -1;
  }

  @media (max-width: ${breakpoints.laptop}) {
    height: 19rem;
  }

  @media (max-width: ${breakpoints.mobile}) {
    height: 16rem;
    padding: 1.5rem 1rem;
  }
`;

export const Tag = styled.span`
  display: inline-flex;
  padding: 0.4rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  font-size: 0.82rem;
  font-weight: 700;
`;

export const Title = styled.span`
  max-width: 52rem;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.08;
  text-wrap: balance;
`;
