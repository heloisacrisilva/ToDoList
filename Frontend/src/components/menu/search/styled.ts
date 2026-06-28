import styled from 'styled-components';

export const SearchContainer = styled.div`
    display: flex;
    align-items: center; 
    padding: 0 15px; 
    border: 1px solid #ccc;
    border-radius: 10px;
    box-shadow: 0px 0px 1cap rgba(0, 0, 0, 0.2);
    height: 2.5rem;
    width: 100%;
    justify-content: space-between;

    svg {
        cursor: pointer;
    }
`;

export const SearchInput = styled.input`
    border: none;
    background-color: transparent;

    &:focus-visible {
        outline: none; 
        border: none;
    }
`;

