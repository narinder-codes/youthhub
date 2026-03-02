import React, { useEffect, useRef, useState } from "react";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import CommonDrawer from "../../../components/common/Drawer/CommonDrawer";
import { IconX } from "@tabler/icons-react";
import AddOrUpdateGalleryImage from "./AddOrUpdateGalleryImage/AddOrUpdateGalleryImage";
import GalleryImagesList from "./GalleryImagesList/GalleryImagesList";
import { useLocation } from "react-router-dom";
import { MenuAccess } from "../../../enums";
import { galleryImagesListService } from "./GalleryImagesList/GalleryImagesListService";
import { IGallery } from "./GalleryImagesList/galleryImagesListTypes";

const GalleryManagement: React.FC = () => {
   const [opened, { open, close }] = useDisclosure(false);
   const [galleryImageId, setGalleryImageId] = useState<number | null>(null);
   const galleryImageListRef = useRef<{ refresh: () => void } | null>(null);
   const [currentPage, setCurrentPage] = useState<number>(1);
   const [gallery, setGallery] = useState<IGallery[]>([]);
   const [galleryImagesCount, setGalleryImagesCount] = useState<number>(0);
   const location = useLocation();
   const access = location.state ? location.state.access : MenuAccess.READ;
   const menuName = location.state ? location.state.menu_name : "Gallery Management";

   const getListGallery = async (defaultPage?: number) => {
     try {
       const response = await galleryImagesListService.listGallery(
         defaultPage || currentPage,
         9
       );
       console.log("Gallery Management - List Gallery", response);
       if (response?.data && response?.data?.data) {
         setGallery(response.data.data.galleryImages);
         setGalleryImagesCount(response.data.data.galleryCount);
       }
     } catch (error) {
       console.error("Error fetching gallery images", error);
     }
   };

   useEffect(() => {
     getListGallery();
   }, [currentPage]);

   const handleClose = () => {
     close();
     setGalleryImageId(null);
   };

   const handleUpdateGallery = (galleryImageId: number) => {
     setGalleryImageId(galleryImageId);
     open();
   };

   const handleAddImage = () => {
     setGalleryImageId(null);
     open();
   };

   return (
     <div className="flex justify-center ">
       <div className="w-full p-2 mt-4 ml-4">
         <div className="flex justify-between items-center mb-4">
           <h5 className="font-[500] text-2xl">Gallery Management</h5>
           <div className="flex space-x-4">
             <Button 
               color="#990007" 
               className="" 
               onClick={handleAddImage} 
               fullWidth
             >
               + Add Image
             </Button>
             <CommonDrawer
               opened={opened}
               onClose={() => close()}
               closeButtonProps={{
                 icon: <IconX size={20} stroke={2} />,
               }}
               title={galleryImageId ? "Update Image" : "Add Image"}
             >
               <AddOrUpdateGalleryImage
                 galleryImageId={galleryImageId}
                 close={handleClose}
                 getListGallery={getListGallery}
               />
             </CommonDrawer>
           </div>
         </div>
         <GalleryImagesList
           access={access}
           ref={galleryImageListRef}
           setGallery={setGallery}
           handleUpdateGallery={handleUpdateGallery}
           getListGallery={getListGallery}
           gallery={gallery}
           galleryImagesCount={galleryImagesCount}
           currentPage={currentPage}
           setCurrentPage={setCurrentPage}
         />
       </div>
     </div>
   );
};

export default GalleryManagement;