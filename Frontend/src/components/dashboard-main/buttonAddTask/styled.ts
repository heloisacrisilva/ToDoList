import styled from "styled-components";

export const DivButton = styled.div`
    display: flex;
    align-items: center; 
    padding: 0 1rem ; 
    border: 1px solid #ccc;
    border-radius: 10px;
    width: 100%;

    &:active {
    transform: scale(0.99);
    opacity: 0.7; 
  }

  &:hover {
      transform: scale(0.99);
      transition: 0.1s ease-in
  }
`;  

export const AddTaskButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
    width: 100%;
    border: none;
    background-color: transparent;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary}; 
    font-size: 15px;
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
    color: #757575;
    height: 40px;

    &:focus-visible {
        outline: none; 
        border: none;
    }
`;  