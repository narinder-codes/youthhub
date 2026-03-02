import { MenuAccess } from "../../../../enums";
import { CategoryStatus } from "./categoryListEnum";


export interface CategoryListProps {
    handleUpdateCategory: (categoryId: number) => void;
    ref: { current: { refresh: () => void } | null };
    access: MenuAccess
};

export interface ICategory {
    category_id: number;
    category_name: string;
    category_description: string;
    created_by: number;
    updated_by: number;
    date_created: string;
    date_updated: string;
    status: CategoryStatus
}
