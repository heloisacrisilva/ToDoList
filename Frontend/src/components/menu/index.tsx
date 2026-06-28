import * as S from "./styled";
import Search from "./search";
import Categories from "./categories";
import PriorityLevel from "./priorityLevel";
import Status from "./status";

const Menu = () => {
  return (
      <S.Menu>
        <S.Title>Menu</S.Title>
        <Search/>
        <Categories/>
        <Status/>
        <PriorityLevel />
      </S.Menu>
  );
};

export default Menu;
