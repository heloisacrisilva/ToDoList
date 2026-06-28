import styled from "styled-components";

export const ContainerCategories = styled.div `
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 0.5rem;
    width: 100%;
`;

export const Title = styled.span `
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary}; 
`;

export const OptionContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 0.5rem;

    .optionActive {
        background-color: #D6D6D6;
    }
`;

export const Options = styled.button `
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

export const BoxColor = styled.div<{ colorid: number }>`
    width: 1rem;
    height: 1rem;
    border-radius: 0.2rem;
    background-color: ${({ theme, colorid }) => theme.palette.genericColors[colorid]};
`;
