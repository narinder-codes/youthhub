import React, { useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { Button, Modal, FileInput, Switch } from "@mantine/core";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import cloudUpload from "../../../../assets/images/cloud_upload.svg";
import sevaListService from "./sevaListService";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import { SevaStatus } from "./sevaListEnum";
import AddOrUpdateSeva from "../AddOrUpdateSeva/AddOrUpdateSeva";
import searchIcon from "../../../../assets/search-icon.svg";
import { ISeva } from "./sevaListTypes";

const SevaList: React.FC = () => {
  const [modalOpened, { open: openModal, close: closeModal }] =
    useDisclosure(false);

  const [addSevaPage, setAddSevaPage] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sevas, setSevas] = useState<ISeva[]>([]);
  const [sevasCount, setSevasCount] = useState<number>(0);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sevaId, setSevaId] = useState<string>("");
  const pageSize = 10;
  const { log } = useLogger();

  const columns: Column[] = [
    { label: "Seva Name", key: "sevaName" },
    { label: "Seva Category", key: "sevaCategoryName" },
    { label: "Seva Price", key: "sevaPrice" },
    { label: "Actions", key: "actions" },
  ];

  const handleEdit = (sevaId: string) => {
    setAddSevaPage(true);
    setSevaId(sevaId);
  };

  const handleFileChange = (file: File | null) => {
    setFile(file);
  };

  const handleUpdateSevaStatus = async (sevaId: string, status: SevaStatus) => {
    try {
      const response = await sevaListService.updateStatus(sevaId, status);
      handleListSeva(1);
      log(LogLevel.INFO, "SevaList :: handleUpdateSevaStatus", response.data);
    } catch (error) {
      log(LogLevel.ERROR, "SevaList :: handleUpdateSevaStatus", error);
    }
  };

  const handleListSeva = async (defaultPage?: number) => {
    setIsLoading(true);
    try {
      const response = await sevaListService.listSeva(
        defaultPage || currentPage,
        pageSize,
        searchTerm
      );
      setIsLoading(false);
      const activeSeva = response.data.data.sevas.filter(
        (seva: any) => seva.status !== SevaStatus.DELETED
      );
      setSevas(activeSeva);
      setSevasCount(response.data.data.sevasCount);
      log(LogLevel.INFO, "SevaList :: handleListSeva", response.data);
    } catch (error) {
      log(LogLevel.ERROR, "SevaList :: handleListSeva", error);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchInput.trim() === "") {
        setSearchTerm("");
      } else if (searchInput.length >= 4) {
        setSearchTerm(searchInput);
      }
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  const handleClose = () => {
    setAddSevaPage(false);
    setSevaId("");
    handleListSeva();
  };

  useEffect(() => {
    handleListSeva();
  }, [currentPage, searchTerm]);

  return (
    <>
      {addSevaPage ? (
        <AddOrUpdateSeva setAddSevaPage={() => handleClose()} sevaId={sevaId} />
      ) : (
        <>
          <div>
            <h1 className="text-2xl font-medium">Seva Management</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
              <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
                <input
                  type="search"
                  className="w-full outline-none"
                  placeholder="Search for Seva"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <img src={searchIcon} alt="search-icon" />
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setAddSevaPage(true)} color="#990007">
                  Add seva
                </Button>
              </div>
            </div>
            {/* <div className="flex justify-between mt-5">
              <Input
                radius="xl"
                placeholder="Search for Seva"
                className="w-2/4"
              />
              <div> */}
            {/* <Button
                  onClick={openModal}
                  variant="outline"
                  color="#990007"
                  className="mr-4"
                >
                  Upload Monthly Pooja Calendar
                </Button> */}
            {/* <Button onClick={() => setAddSevaPage(true)} color="#990007">
                  Add seva
                </Button>
              </div>
            </div> */}

            <CommonDataTable
              columns={columns}
              data={sevas}
              totalCount={sevasCount}
              renderActions={(row: any) => (
                <div className="flex space-x-2">
                  <Switch
                    key={row.sevaId}
                    size="xs"
                    className="mt-1 cursor-pointer"
                    checked={row.status === SevaStatus.ACTIVE}
                    onChange={() =>
                      handleUpdateSevaStatus(
                        row.sevaId,
                        row.status === SevaStatus.ACTIVE
                          ? SevaStatus.INACTIVE
                          : SevaStatus.ACTIVE
                      )
                    }
                  />
                  <img
                    src={editIcon}
                    alt="Edit"
                    className="cursor-pointer"
                    onClick={() => handleEdit(row.sevaId)}
                  />
                  <img
                    src={deleteIcon}
                    alt="Delete"
                    className="cursor-pointer"
                    onClick={() =>
                      handleUpdateSevaStatus(row.sevaId, SevaStatus.DELETED)
                    }
                  />
                </div>
              )}
              pageSize={pageSize}
              isPagination={true}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />

            <Modal
              opened={modalOpened}
              onClose={closeModal}
              title="Upload Monthly Pooja Calendar"
              styles={{
                title: {
                  fontSize: "1.25rem",
                  color: "#990007",
                  fontWeight: "500",
                },
              }}
            >
              <div className="border border-[#c2c2c2] rounded-lg flex flex-col items-center justify-center p-4 py-6 mb-6 mt-2">
                {file ? (
                  <div className="text-center">
                    <p className="text-lg text-gray-700">{file.name}</p>
                  </div>
                ) : (
                  <img src={cloudUpload} alt="Upload" className="w-16 h-16" />
                )}
                <div className="relative">
                  <FileInput
                    placeholder="Upload Seva Image"
                    className="absolute bottom-0 left-0 opacity-0"
                    onChange={handleFileChange}
                  />
                  <Button
                    variant="outline"
                    color="#990007"
                    className="pointer-events-none mt-2"
                  >
                    Choose PDF File
                  </Button>
                </div>
              </div>
              <Button color="#990007" fullWidth>
                Upload Calendar
              </Button>
            </Modal>
          </div>
        </>
      )}
    </>
  );
};

export default SevaList;
