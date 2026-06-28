import styled from "styled-components";

export const ContainerTag = styled.div`
    display: flex;
    align-items: center;
    gap: 0.3rem;
    text-align: start;
    font-family: ${({ theme }) => theme.typography.fontFamily.primary}; 
    font-size: 14px;
    font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
    padding: 0 0.5rem;
    border-radius: 0.2rem;
`;

export const BoxColor = styled.div<{ category: number }>`
    width: 1rem;
    height: 1rem;
    border-radius: 0.2rem;
    background-color: ${({ theme, category }) => theme.palette.genericColors[category]};
`;