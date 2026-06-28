import { useFilter } from "@/providers/filters/FilterContext";
import * as S from "./styled";
import { IoSearchCircleOutline } from "react-icons/io5";
import { useState } from "react";

const Search = () => {
  const { filters, updateFilter } = useFilter();
  const [search, setSearch] = useState<string | undefined>(filters.search);
  
  const handleSearch = () => {
    updateFilter("search", search);
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <S.SearchContainer>
      <S.SearchInput
        placeholder="pesquisar por tarefas"
        onChange={(e) => setSearch(e.target.value)}
        onKeyUp={handleKeyDown}
      />
      <IoSearchCircleOutline onClick={handleSearch} size={26} color="#757575" />
    </S.SearchContainer>
  );
};

export default Search;
