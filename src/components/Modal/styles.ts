import styled from "styled-components";
import { breakpoints, colors, shadows } from "../../styles";

export const Modal = styled.div`
  display: none;
  align-items: center;
  justify-content: center;

  position: fixed;
  top: 0;

  width: 100%;
  height: 100%;
  z-index: 1;

  &.visible {
    display: flex;
  }

  .overlay {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(26, 28, 33, 0.68);
    backdrop-filter: blur(6px);
    cursor: pointer;
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;
    justify-content: end;

    .overlay {
      height: 20%;
    }
  }
`;

export const ModalContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: row;
  width: calc(100% - 2rem);
  max-width: 64rem;
  margin: 0 auto;
  padding: 2rem;
  gap: 1.5rem;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 1.5rem;
  background-color: ${colors.white};
  box-shadow: ${shadows.elevated};
  color: ${colors.gray};

  img:first-child {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: block;
    width: 2rem;
    height: 2rem;
    padding: 0.45rem;
    border-radius: 50%;
    background: ${colors.sugarMilk};
    cursor: pointer;
  }

  img {
    width: 18rem;
    height: 18rem;
    flex-shrink: 0;
    border-radius: 1rem;
    object-fit: cover;
  }

  div {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;

    h3 {
      padding-right: 1.75rem;
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.15;
    }

    p {
      color: ${colors.muted};
      font-size: 0.95rem;
      font-weight: 400;
      line-height: 1.65;
    }
  }

  @media (min-width: ${breakpoints.mobile}) {
    button {
      max-width: 60%;
    }
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;

    width: 100%;
    height: min(80%, 42rem);
    margin: 0;
    padding: 1.25rem;
    border-radius: 1.5rem 1.5rem 0 0;
    overflow-y: auto;

    img:first-child {
      top: 1rem;
      right: 1rem;
      left: auto;
      transform: none;
    }

    img {
      width: 100%;
      height: 14rem;
      border-radius: 1rem;
    }

    div {
      gap: 1rem;
    }

    button {
      max-width: 100%;
      align-self: stretch;
    }
  }
`;
