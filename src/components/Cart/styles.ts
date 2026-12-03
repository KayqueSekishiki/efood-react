import styled from "styled-components";
import { breakpoints, colors, shadows } from "../../styles";
import { Button } from "../Button/styles";
import dump from "../../assets/icon/dump.svg";

export const CartContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: flex-end;
  z-index: 10;

  &.is-open {
    display: flex;
  }

  background: rgba(28, 29, 34, 0.58);
  backdrop-filter: blur(4px);

  form {
    width: 100%;
    max-width: 27rem;
    height: 100%;
    overflow-y: auto;
    background-color: ${colors.white};
    z-index: 20;
    padding: 2rem 1.5rem;
    box-shadow: ${shadows.elevated};
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;

    form {
      height: 75%;
      max-width: 100%;
    }
  }
`;

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: transparent;
  cursor: pointer;

  @media (max-width: ${breakpoints.mobile}) {
    height: 25%;
  }
`;

export const Sidebar = styled.aside`
  color: ${colors.gray};

  ${Button} {
    max-width: 100%;
    width: 100%;
  }

  @media (max-width: ${breakpoints.mobile}) {
    ${Button} {
      padding: 1rem 0.5rem;
      font-size: 1rem;
    }
  }
`;

export const Prices = styled.p`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: bold;
  font-size: 0.875rem;
  color: ${colors.gray};
  margin: 1.5rem 0 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${colors.border};

  span {
    display: block;
    font-size: 0.75rem;
  }
`;

export const CartItem = styled.li`
  position: relative;
  display: flex;
  padding: 0.85rem;
  border: 1px solid ${colors.border};
  border-radius: 1rem;
  background-color: ${colors.white};
  gap: 1rem;
  margin-bottom: 0.75rem;
  box-shadow: ${shadows.card};

  img {
    width: 5.5rem;
    height: 5.5rem;
    border-radius: 0.75rem;
    object-fit: cover;
  }

  h3 {
    font-weight: 900;
    color: ${colors.gray};
    font-size: 1rem;
    margin-bottom: 0.45rem;
  }

  span {
    display: block;
    font-weight: 400;
    color: ${colors.pureHearted};
    font-size: 0.9rem;
    line-height: 1.375rem;
  }

  button {
    background-image: url(${dump});
    width: 1rem;
    height: 1rem;
    border: none;
    border-radius: 0.35rem;
    background-color: ${colors.flowerBed};
    position: absolute;
    bottom: 0.5rem;
    right: 0.5rem;
    cursor: pointer;
  }
`;

export const Title = styled.h3`
  margin-bottom: 1rem;
  color: ${colors.gray};
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.03em;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  flex: auto;

  gap: 0.4rem;
  color: ${colors.gray};
  margin-top: 0.85rem;

  label {
    display: block;
  }

  input {
    width: 100%;
    min-height: 2.8rem;
    padding: 0.65rem 0.75rem;

    color: ${colors.gray};
    background-color: ${colors.sugarMilk};
    border: 1px solid ${colors.border};
    border-radius: 0.65rem;
    transition: border 160ms ease, box-shadow 160ms ease;

    &:focus {
      border-color: ${colors.pureHearted};
      box-shadow: 0 0 0 3px rgba(217, 79, 69, 0.1);
      outline: none;
    }
  }

  label,
  input {
    font-weight: 700;
    font-size: 0.875rem;
    line-height: 100%;
    letter-spacing: 0%;

    &.error {
      border: 0.0625rem solid red;
    }
  }

  input::placeholder {
    font-style: italic;
    color: ${colors.muted};
    opacity: 0.7;
  }
`;

export const DoubleInputGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  .flex-grow--2 {
    flex-grow: 2;
  }
`;

export const DeliveryButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.5rem;
`;

export const Message = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  font-weight: 400;
  font-size: 0.875rem;
  line-height: 1.375rem;
  letter-spacing: 0%;
  text-align: justify;

  margin-top: 1rem;

  color: ${colors.muted};
`;
