import { Category } from "@/types";
import { api } from "./api";

type ApiCategory = {
    ID: number;
    Name: string;
  };

const traslateCategory = ({ ID, Name }: ApiCategory): Category => ({
    id: ID,
    name: Name
});

export const getApiCategories = async () => {
    try {
      const result = await api.get<ApiCategory[]>("/categories");
      return result.data.map(category => traslateCategory(category));
    } catch (error) {
      console.log(error);
      throw error;
    }
  };
  