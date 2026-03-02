import { NotificationStatus } from "./notificationListEnum";

// export interface UsersListProps {
//     access: MenuAccess,
//     handleUpdateUser: (userId: number) => void
// };

export interface IRole {
  role_id: number;
  role_name: string;
  role_description: string;
  status: NotificationStatus;
}
