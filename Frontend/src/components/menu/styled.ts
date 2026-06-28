import styled from "styled-components";

export const Menu = styled.aside`
  height: 100%;
  width: 100%;
  max-width: 350px;
  padding: 2rem;
  background: ${({ theme }) => theme.palette.backgrounds.menu};
  border-radius: 15px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 1.5rem;

  @media (max-width: 920px) {
    display: none;
  }
`;

export const Title = styled.h1`
  width: 100%;
  color: #000000;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;
