import { createGlobalStyle } from "styled-components";

export const colors = {
  white: "#FFFFFF",
  sugarMilk: "#F7F6F3",
  flowerBed: "#FFF0E9",
  pureHearted: "#D94F45",
  gray: "#34363D",
  muted: "#747780",
  border: "#E9E5E0",
};

export const breakpoints = {
  desktop: "1280px",
  laptop: "1024px",
  tablet: "768px",
  mobile: "500px",
};

export const shadows = {
  card: "0 14px 36px rgba(42, 35, 31, 0.08)",
  elevated: "0 24px 64px rgba(32, 26, 24, 0.2)",
};

export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'DM Sans', sans-serif;
    list-style: none;
    text-decoration: none;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: ${colors.sugarMilk};
    color: ${colors.gray};
    line-height: 1.5;
  }

  #root {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    width: 100%;
  }

  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 72rem;
    margin: 0 auto;
  }

  button,
  input {
    font: inherit;
  }

  button:focus-visible,
  a:focus-visible,
  input:focus-visible {
    outline: 3px solid rgba(217, 79, 69, 0.35);
    outline-offset: 3px;
  }

  ::selection {
    color: ${colors.white};
    background: ${colors.pureHearted};
  }
`;
