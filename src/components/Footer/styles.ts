import styled from "styled-components";
import { breakpoints, colors } from "../../styles";

export const Container = styled.footer`
  min-height: 15rem;
  padding: 2.75rem 1.5rem;
  border-top: 1px solid ${colors.border};
  background-color: ${colors.white};
  color: ${colors.muted};
  font-size: 0.82rem;

  .container {
    gap: 1.25rem;
    text-align: center;
  }

  p {
    max-width: 40rem;
    line-height: 1.7;
    text-align: center;
  }
`;

export const Links = styled.ul`
  display: flex;
  gap: 0.65rem;
  margin: 0.25rem 0;

  a {
    display: grid;
    width: 2.5rem;
    height: 2.5rem;
    place-items: center;
    border-radius: 50%;
    background: ${colors.sugarMilk};
    transition:
      transform 160ms ease,
      background 160ms ease;

    &:hover {
      background: ${colors.flowerBed};
      transform: translateY(-2px);
    }
  }

  img {
    width: 2.5rem;
    height: auto;
  }

  @media (max-width: ${breakpoints.mobile}) {
    margin: 0.25rem 0;
  }
`;
