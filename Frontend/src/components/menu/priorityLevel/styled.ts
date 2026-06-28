import styled from "styled-components";

export const Container = styled.div `
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 0.5rem;
`;

export const OptionsContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 0.5rem;

    .levelActive {
        background-color: #D6D6D6;
    }
`;

export const Option = styled.button `
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    background-color: transparent;
    border: none;
    text-align: start;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary}; 
    font-size: 14px;
    font-weight: ${({ theme }) => theme.typography.fontWeight.light};
    padding: 0.2rem 0.4rem;
    border-radius: 0.2rem;

    &:hover {
        scale: 0.95;
    }
`;
