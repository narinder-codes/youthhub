export interface AddOrUpdateCategoryProps {
    categoryId: number | null;
    close: () => void;
    setAddSevaPage: React.Dispatch<React.SetStateAction<any>>
};

// export interface AddOrUpdateSevaProps {
//     setAddSevaPage: React.Dispatch<React.SetStateAction<boolean>>;
//     sevaId: string | null;
//   }