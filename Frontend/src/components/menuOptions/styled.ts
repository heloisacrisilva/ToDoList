import styled from "styled-components";
import { MenuButton, MenuItem, MenuItems } from "@headlessui/react";

export const Container = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const Button = styled(MenuButton)`
  cursor: pointer;
  border: none;
  font-size: 25px;
  transition: "color 0.3s";
  background-color: #e6e6e6;
  border-radius: 8px;
  &:hover {
       scale: 1.1;
   }
`;

export const MenuContent = styled(MenuItems)`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;

  background-color: ${({ theme }) => theme.palette.backgrounds.modal};
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  padding: 5px;
  border-radius: 3px;
  font-size: 15px;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  transition: background-color 0.3s;
  transform: translate(-30px, 10px);
`;

export const MenuOption = styled(MenuItem)`
  padding: 2px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${({ theme }) => theme.palette.backgrounds.menu};
  }
`;

export const OptionButton = styled.button`
  background-color: transparent;
  border: none;
`;

