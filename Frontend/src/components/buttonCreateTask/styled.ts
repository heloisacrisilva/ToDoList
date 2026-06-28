import styled from "styled-components";

export const ContainerButton =  styled.div`
    display: flex;
    justify-content: center;
`;
export const ButtonCreate = styled.button`
    font-size: 18px;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semiBold};
    color: ${({ theme }) => theme.palette.text.secondary};
    background-color: ${({ theme }) => theme.palette.button.button_modal};
    opacity: 70%;
    border-radius: 5px;
    width: 20%;
    padding: 0.5rem;
    border: none;

    @media (max-width: 570px) {
      font-size: 13px;
      width: 35%;
    }
`;
