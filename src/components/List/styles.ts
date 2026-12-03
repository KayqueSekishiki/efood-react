import styled from "styled-components";
import { breakpoints, colors } from "../../styles";

type Props = {
  $list: "restaurant" | "dish";
};

export const SectionIntro = styled.div`
  width: 100%;
  padding: 3.5rem 1.5rem 0;

  @media (max-width: ${breakpoints.mobile}) {
    padding: 2.5rem 1rem 0;
  }
`;

export const Eyebrow = styled.span`
  color: ${colors.pureHearted};
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

export const Heading = styled.h2`
  margin-top: 0.45rem;
  color: ${colors.gray};
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.15;
  text-wrap: balance;
`;

export const Subheading = styled.p`
  max-width: 42rem;
  margin-top: 0.55rem;
  color: ${colors.muted};
  font-size: 0.98rem;
  line-height: 1.65;
`;

export const Container = styled.div<Props>`
  display: grid;

  grid-template-columns: ${({ $list }) =>
    $list === "restaurant" ? "repeat(2, minmax(0, 1fr))" : "repeat(3, minmax(0, 1fr))"};

  padding: ${({ $list }) => ($list === "restaurant" ? "2.75rem" : "2.25rem")} 0 6rem;
  gap: ${({ $list }) => ($list === "restaurant" ? "2rem" : "1.5rem")};

  @media (max-width: ${breakpoints.laptop}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;

    padding: 3rem 1.5rem 4.5rem;
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: repeat(${({ $list }) => ($list === "restaurant" ? 1 : 2)}, minmax(0, 1fr));
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
    padding: 2rem 1rem 3.5rem;
  }
`;
