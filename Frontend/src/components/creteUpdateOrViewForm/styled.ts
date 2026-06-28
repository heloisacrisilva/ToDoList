import styled from "styled-components";

export const Container = styled.div`
  display: flex;
`;

export const Form = styled.form`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 1rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 1rem;
`;

export const InputsContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TaskTitle = styled.label`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semiBold};
  font-size: 32px;
  padding: 0.5rem;
  @media (max-width: 650px) {
    font-size: 25px;
    padding: 0.1rem;
  }
`;

export const InputTitle = styled.input`
  font-size: 20px;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
  width: 100%;
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: 1px solid #757575;
  padding: 0.5rem;
  @media (max-width: 650px) {
    font-size: 12px;
    padding: 0.2rem;
  }

  &::placeholder {
    font-size: 20px;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
    color: ${({ theme }) => theme.palette.text.terciary};
    padding: 0.3;
    @media (max-width: 650px) {
      font-size: 12px;
      padding: 0;
    }
    @media (max-width: 330px) {
      font-size: 11px;
      padding: 0;
    }
  }

  &:focus-visible {
    outline: none;
  }
`;

export const DescriptionArea = styled.textarea`
  font-size: 16px;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
  padding: 1rem;
  border-radius: 10px;
  width: 100%;
  border-color: #b3b3b3;

  &::placeholder {
    font-size: 16px;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

    @media (max-width: 650px) {
      font-size: 13px;
      width: 35%;
    }
  }

  &:focus-visible {
    outline: none;
  }
`;

export const SelectName = styled.label`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-size: 16px;
  padding: 0.6rem 0.8rem 0rem 1rem;

  @media (max-width: 650px) {
    font-size: 13px;
  }

  @media (max-width: 330px) {
    font-size: 11px;
    padding: 0.5rem;
  }
`;

export const SelectOptions = styled.select`
  font-size: 16px;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
  width: 21%;
  border-radius: 8px;
  border-color: #b3b3b3;
  padding: 0.5rem;
  cursor: pointer;

  @media (max-width: 650px) {
    font-size: 13px;
    width: 35%;
  }

  @media (max-width: 330px) {
    font-size: 11px;
    padding: 0;
  }

  &:focus {
    outline: none;
  }
`;

export const StyledError = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.palette.button.status.pending};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  padding: 0.8rem;
`;
