import { MenuAccess } from "../../../../enums";
import { GalleryStatus } from "./galleryImagesListEnum";

export interface IGallery {
  gallery_image_id: number;
  gallery_image_url: string;
  category_id: number;
  status: GalleryStatus;
}

export interface GalleryImagesListProps {
  handleUpdateGallery: (galleryImageId: number) => void;
  access: MenuAccess;
  ref: React.RefObject<{ refresh: () => void } | null>;
  getListGallery: () => Promise<void>;
  gallery: IGallery[];
  galleryImagesCount: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setGallery: React.Dispatch<React.SetStateAction<IGallery[]>>;
}
