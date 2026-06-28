import Swal from "sweetalert2";
import React from "react";
import * as S from "./styled";
import { Menu } from "@headlessui/react";

interface MenuOptionsProps {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const MenuOptions = ({ onView, onEdit, onDelete }: MenuOptionsProps) => {
  const handleDeleteClick = () => {
    const isSmallScreen = window.matchMedia("(max-width: 600px)").matches;

    Swal.fire({
      title: "Tem certeza que deseja excluir a tarefa?",
      icon: isSmallScreen ? undefined : "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir!",
      confirmButtonColor: "#5189dd",
      cancelButtonText: "Cancelar",
      willOpen: () => {
        const popup = Swal.getPopup();
        if (popup) {
          if (window.matchMedia("(max-width: 600px)").matches) {
            popup.style.maxWidth = "60%";
            popup.style.maxHeight = "60%";
            popup.style.fontSize = "10px";
          } else {
            popup.style.maxWidth = "60%";
            popup.style.maxHeight = "75%";
          }
        }
      },
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete();
      }
    });
  };

  const options = [
    {
      onSelect: () => onView(),
      label: "Visualizar",
    },
    {
      onSelect: () => onEdit(),
      label: "Editar",
    },
    {
      onSelect: () => handleDeleteClick(),
      label: "Excluir",
    },
  ];
  return (
    <S.Container>
      <Menu>
        <S.Button>&#x22EE;</S.Button>
        <S.MenuContent transition anchor="bottom end">
          {options.map((op, i) => (
            <S.MenuOption key={i}>
              <S.OptionButton onClick={op.onSelect}>{op.label}</S.OptionButton>
            </S.MenuOption>
          ))}
        </S.MenuContent>
      </Menu>
    </S.Container>
  );
};

export default MenuOptions;
