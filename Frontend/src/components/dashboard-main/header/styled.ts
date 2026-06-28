import styled from "styled-components";

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.4rem;
`;

export const Title = styled.h1`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 7rem;
  min-width: 80%;

  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  @media (max-width: 509px) {
    font-size: 1.8rem;
  }

  @media (max-width: 380px) {
    font-size: 1.2rem;
  }
`;

export const TaskCounter = styled.button`
  background-color: #eee;
  border-radius: 20%;
  padding: 0.5rem 1rem;
  font-size: 1.9rem;
  border: none;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  z-index: 100;
  margin: 0 4px;
  @media (max-width: 500px) {
    font-size: 1.3rem;
  }
`;
