
import styled from "styled-components";

export const TaskItemContainer = styled.li`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  gap: 2rem;
`;

export const TaskItemSubContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
  width: 80%;
`;

export const TaskInfosContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
`;

export const TaskTitle = styled.h3`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  transition: text-decoration 0.3s ease;
  @media (max-width:500px) {
    font-size: 17px;
  }
`;

export const TaskPriority = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
`;

export const TaskCategory = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
`;

export const CheckboxContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`;


export const ContainerTags = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  opacity: 80%;
`;

export const ContainerTitle = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;

  .check {
    text-decoration: line-through;
  }
`;

export const Split = styled.div`
  width: 0.1rem;
  background-color: ${({ theme }) => theme.palette.text.terciary};
  height: 1.2rem;
  margin: 0 0.5rem;
`;

