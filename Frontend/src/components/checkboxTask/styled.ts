import styled from "styled-components";

export const ContainerCheckbox = styled.label`
    display: flex;
    align-items: center;
`;

export const Checkbox = styled.input`
    -webkit-appearance: none; 
    width: 2rem;
    height: 2rem; 
    border: 1px solid #757575; 
    border-radius: 15px; 
    outline: none; 
    cursor: pointer;

    &:checked {
        background-color: #757575; 
    }
`;
