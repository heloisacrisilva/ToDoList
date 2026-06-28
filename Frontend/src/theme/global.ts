
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    overflow: hidden;
    overflow-y: hidden;
    overflow-x: hidden;
  }

  html, body {
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.typography.fontFamily.primary}; 
    margin: 0;
    font-weight: normal;
  }

  p {
    font-family: ${({ theme }) => theme.typography.fontFamily.primary}; 
    margin: 0;
  }

  a {
    text-decoration: none;
    color: inherit; 
  }

  ul, ol {
    list-style: none; 
  }

  img {
    max-width: 100%; 
    height: auto; 
  }

  button {
    cursor: pointer; 
  }

  ::-webkit-scrollbar {
    width: 0.8rem; 
    background-color: transparent; 
}

::-webkit-scrollbar-thumb {
    background-color: #E6E6E6; 
    border-radius: 0.5rem; 
}

::-webkit-scrollbar-thumb:hover {
    background-color: #D4D4D4; 
}

::-webkit-scrollbar-track {
    background-color: transparent; 
}
`;

export default GlobalStyle;
