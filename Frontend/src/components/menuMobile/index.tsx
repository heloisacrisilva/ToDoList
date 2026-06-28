import { TiThMenu, TiTimes } from "react-icons/ti";
import * as S from "./styled";
import Search from "../menu/search";
import Categories from "../menu/categories";
import StatusTask from "../menu/status";
import PriorityLevel from "../menu/priorityLevel";
import { useToggle } from "@/hooks/useToggle";
import { motion } from "framer-motion";

const Menu = ({ toggle }: { toggle: () => void }) => (
  <S.ContainerMenu
    as={motion.div}
    initial={{ x: -30, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: -30, opacity: 0 }}
    transition={{ duration: 0.5 }}
    onClick={(e) => e.stopPropagation()}
  >
    <S.HeaderMenu>
      <S.Title>Menu</S.Title>
      <TiTimes onClick={toggle} color="black" size={32} />
    </S.HeaderMenu>
    <Search />
    <Categories />
    <StatusTask />
    <PriorityLevel />
  </S.ContainerMenu>
);

const MobileMenu = () => {
  const { isOpen, toggle } = useToggle();

  return (
    <S.Container>
      {isOpen && <Menu toggle={toggle} />}
      <TiThMenu onClick={toggle} color="black" size={32} />
    </S.Container>
  );
};

export default MobileMenu;
