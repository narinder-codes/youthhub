import { forwardRef, useEffect } from "react";
import {
  createTheme,
  Flex,
  MantineProvider,
  Pagination,
  Switch,
  Tooltip,
} from "@mantine/core";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import { GalleryImagesListProps, IGallery } from "./galleryImagesListTypes";
import { useLogger } from "../../../../hooks";
import { galleryImagesListService } from "./GalleryImagesListService";
import { LogLevel, MenuAccess } from "../../../../enums";
import { GalleryStatus } from "./galleryImagesListEnum";

const theme = createTheme({
  cursorType: "pointer",
});

const GalleryImagesList = forwardRef<
  {
    refresh: () => void;
  },
  GalleryImagesListProps
>(
  (
    {
      handleUpdateGallery,
      access,
      getListGallery,
      gallery,
      setGallery,
      galleryImagesCount,
      currentPage,
      setCurrentPage,
    },
    ref
  ) => {
    const pageSize = 9;
    const { log } = useLogger();

    useEffect(() => {
      getListGallery();
    }, [currentPage]);

    const handleUpdateCategoryStatus = async (
      galleryImageId: number,
      status: GalleryStatus
    ) => {
      try {
        console.log(galleryImageId, status);
        const response = await galleryImagesListService.updateGalleyStatus(
          galleryImageId,
          status
        );
        log(
          LogLevel.INFO,
          "GalleryList :: handleUpdateCategoryStatus",
          response.data
        );
        // getListGallery();
        setGallery((prevGallery) =>
          status === GalleryStatus.DELETED
            ? prevGallery.filter(
                (item) => item.gallery_image_id !== galleryImageId
              )
            : prevGallery.map((item) =>
                item.gallery_image_id === galleryImageId
                  ? { ...item, status }
                  : item
              )
        );
      } catch (error) {
        log(
          LogLevel.ERROR,
          "GalleryList :: handleUpdateCategoryStatus Error",
          error
        );
      }
    };

    return (
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 gap-y-8">
          {gallery.length === 0 && <p>No Gallery Images Found</p>}
          {gallery.map((item) => (
            <div
              key={item.gallery_image_id}
              className="template-item border border-[#F5C1A3] rounded-xl  overflow-hidden w-[300px] mx-auto"
            >
              <img
                src={item.gallery_image_url}
                className="w-full h-72 object-cover"
                alt="Gallery"
              />
              <Flex align="center" justify="space-between" className="p-4">
                {access === MenuAccess.WRITE && (
                  <>
                    <MantineProvider theme={theme}>
                      <Tooltip
                        label={item.status === 1 ? "Deactivate" : "Activate"}
                        refProp="rootRef"
                        withArrow
                      >
                        <Switch
                          color="#11B685"
                          onChange={() =>
                            handleUpdateCategoryStatus(
                              item.gallery_image_id,
                              item.status === GalleryStatus.ACTIVE
                                ? GalleryStatus.INACTIVE
                                : GalleryStatus.ACTIVE
                            )
                          }
                          size="sm"
                          checked={item.status === GalleryStatus.ACTIVE}
                        />
                      </Tooltip>
                    </MantineProvider>
                    <Tooltip
                      label="Edit"
                      withArrow
                      arrowPosition="center"
                      color="#990007"
                    >
                      <img
                        src={editIcon}
                        alt="Edit"
                        className="cursor-pointer"
                        onClick={() =>
                          handleUpdateGallery(item.gallery_image_id)
                        }
                      />
                    </Tooltip>
                    <Tooltip
                      label="Delete"
                      withArrow
                      arrowPosition="center"
                      color="#990007"
                    >
                      <img
                        src={deleteIcon}
                        alt="Delete"
                        className="cursor-pointer"
                        onClick={() =>
                          handleUpdateCategoryStatus(
                            item.gallery_image_id,
                            GalleryStatus.DELETED
                          )
                        }
                      />
                    </Tooltip>
                  </>
                )}
              </Flex>
            </div>
          ))}
        </div>
        {galleryImagesCount > 0 && (
          <div className="mt-4 flex justify-center">
            <Pagination
              color="#F5BE14"
              total={Math.ceil(galleryImagesCount / pageSize)}
              value={currentPage}
              onChange={setCurrentPage}
              styles={{
                control: {
                  color: "black",
                },
              }}
            />
          </div>
        )}
      </div>
    );
  }
);

export default GalleryImagesList;
