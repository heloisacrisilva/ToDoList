import styled from "styled-components";

export const LoaderContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TaskList = styled.ul`
  margin-top: 10px;
  overflow-y: scroll;
  height: 80%;
  padding-right: 1rem;
`;

export const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 1rem;
  flex-direction: column;
  align-items: center;
  height: 90%;
`;

export const NoTasksImage = styled.img`
  max-width: 52%;
  padding-top: 3rem;
  @media (max-width: 600px) {
    display: none;
  }
`;

export const Text = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
  color: #000000;
  opacity: 70%;

  @media (max-width: 500px) {
    font-size: 1.2rem;
  }

  @media (max-width: 380px) {
    font-size: 1rem;
  }
`;
