import "./App.css";
import { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import PublicRoutes from "./components/common/PublicRoutes/PublicRoutes";
import PrivateRoutes from "./components/common/PrivateRoutes/PrivateRoutes";
import "react-datepicker/dist/react-datepicker.css";
import { setupInterceptors } from "./api/axiosConfig";
import { useLoader } from "./hooks/useLoader";
import { useToast } from "./hooks/useToast";
import { useAuth, useLogger } from "./hooks";
import { LogLevel } from "./enums";
import LoadingFallback from "./components/common/LoadingFallback/LoadingFallback";

const Header = lazy(() => import("./components/common/Header/Header"));
const Login = lazy(() => import("./pages/Login/Login"));
const OtpLogin = lazy(() => import("./pages/Login/OtpLogin/OtpLogin"));
const ForgetPassword = lazy(
  () => import("./pages/Login/ForgetPassword/ForgetPassword")
);
const ResetPassword = lazy(
  () => import("./pages/Login/ResetPassword/ResetPassword")
);

const Dashboard = lazy(() => import("./pages/Admin/Dashboard/Dashboard"));

const UserManagement = lazy(
  () => import("./pages/Admin/UserManagement/UserManagement")
);
const RoleManagement = lazy(
  () => import("./pages/Admin/RoleManagement/RoleManagement")
);
const SevaManagement = lazy(
  () => import("./pages/Admin/SevaManagement/SevaManagement")
);
const DevoteeManagement = lazy(
  () => import("./pages/Admin/DevoteeManagement/DevoteeManagement")
);
const CategoryManagement = lazy(
  () => import("./pages/Admin/CategoryManagement/CategoryManagement")
);
const ReceiptManagement = lazy(
  () => import("./pages/Admin/ReceiptManagement/ReceiptManagement")
);
const EventManagement = lazy(
  () => import("./pages/Admin/EventManagement/EventManagement")
);
const CustomerSupportManagement = lazy(
  () =>
    import("./pages/Admin/CustomerSupportManagement/CustomerSupportManagement")
);
const NotificationManagement = lazy(
  () => import("./pages/Admin/NotificationManagement/NotificationManagement")
);
const BlogManagement = lazy(
  () => import("./pages/Admin/BlogManagement/BlogManagement")
);
const GalleryManagement = lazy(
  () => import("./pages/Admin/GalleryManagement/GalleryManagement")
);
const SideBarMenu = lazy(
  () => import("./components/common/SideBarMenu/SideBarMenu")
);
const DevoteeBookingManagement = lazy(
  () =>
    import("./pages/Admin/DevoteeBookingManagement/DevoteeBookingManagement")
);
const AddOrUpdateReceipt = lazy(
  () =>
    import("./pages/Admin/ReceiptManagement/AddOrUpdateReceipt/AddOrUpdateReceipt")
);
const ReceiptView = lazy(
  () => import("./pages/Admin/ReceiptManagement/ReceiptView/ReceiptView")
);
const SevaReceiptDetails = lazy(
  () =>
    import("./pages/Admin/DevoteeBookingManagement/DevoteeBookingsDetails/DevoteeBookingsDetails")
);
const AddOrUpdateCustomerSupport = lazy(
  () =>
    import("./pages/Admin/CustomerSupportManagement/AddOrUpdateCustomerSupport/AddOrUpdateCustomerSupport")
);
const BroadcastManagement = lazy(
  () => import("./pages/Admin/BroadcastManagement/BroadcastManagement")
);
const PasswordPolicy = lazy(
  () => import("./pages/Admin/PasswordPolicy/PasswordPolicy")
);

const FormBuilder = lazy(() => import("./pages/Admin/FormBuilder/FormBuilder"));

const TenantManagement = lazy(
  () => import("./pages/Admin/TenantManagement/TenantManagement")
);

const TenantDetails = lazy(
  () => import("./pages/Admin/TenantManagement/TenantDetails/TenantDetails")
);

const ProjectDetails = lazy(
  () => import("./pages/Admin/ProjectDetails/ProjectDetails")
);

function App() {
  const { userToken, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const { showLoader, hideLoader } = useLoader();
  const { showToast } = useToast();
  const { setLogLevel, log } = useLogger();

  setupInterceptors(userToken, logout, showLoader, hideLoader, showToast, log);
  setLogLevel(LogLevel.INFO);

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Header />
      <div className="flex flex-col md:flex-row w-full">
        {isAuthenticated && (
          <aside className="w-full md:w-[20%] hidden md:block ">
            <SideBarMenu />
          </aside>
        )}
        <main
          className={`w-full h-screen relative ${isAuthenticated
            ? "md:w-[80%] sm:w-[100%] xs:w-[100%] pt-20 sm:pt-16 md:pt-20"
            : ""
            } ${!location.state ? "" : ""}`}

        // className={`w-full h-screen relative md:w-[80%] sm:w-[100%] xs:w-[100%] pt-20 sm:pt-16 md:pt-20  ${
        //   !location.state ? "px-2 lg:px-4" : ""
        // }`}
        >
          <Routes>
            <Route
              path="/"
              element={<PublicRoutes element={<Navigate to="/login" />} />}
            />
            <Route
              path="/login"
              element={<PublicRoutes element={<Login />} />}
            />

            <Route
              path="/otp-login"
              element={<PublicRoutes element={<OtpLogin />} />}
            />
            <Route
              path="/forget-password"
              element={<PublicRoutes element={<ForgetPassword />} />}
            />
            <Route
              path="/reset-password"
              element={<PublicRoutes element={<ResetPassword />} />}
            />
            <Route
              path="/dashboard"
              element={<PrivateRoutes element={<Dashboard />} />}
            />
            <Route
              path="/user-management"
              element={<PrivateRoutes element={<UserManagement />} />}
            />
            <Route
              path="/role-management"
              element={<PrivateRoutes element={<RoleManagement />} />}
            />
            <Route
              path="/seva-management"
              element={<PrivateRoutes element={<SevaManagement />} />}
            />
            {/* <Route
              path="/seva-management/add-update-seva"
              element={<PrivateRoutes element={<AddOrUpdateSeva />} />}
            /> */}
            <Route
              path="/devotee-list"
              element={<PrivateRoutes element={<DevoteeManagement />} />}
            />

            <Route
              path="/devotee-booking"
              element={<PublicRoutes element={<DevoteeBookingManagement />} />}
            />
            <Route
              path="/category-management"
              element={<PrivateRoutes element={<CategoryManagement />} />}
            />
            <Route
              path="/devotee-booking/view-receipt"
              element={<PublicRoutes element={<SevaReceiptDetails />} />}
            />
            <Route
              path="/seva-bookings"
              element={<PrivateRoutes element={<ReceiptManagement />} />}
            />
            {/* <Route
              path="/seva-receipt/add-receipt"
              element={<PrivateRoutes element={<AddOrUpdateReceipt setAddSevaBookingPage={function (value: React.SetStateAction<boolean>): void {
                throw new Error("Function not implemented.");
              } } booking_id={""} />} />}
            /> */}
            <Route
              path="/seva-receipt/view-receipt"
              element={<PrivateRoutes element={<ReceiptView />} />}
            />
            <Route
              path="/event-management"
              element={<PrivateRoutes element={<EventManagement />} />}
            />
            <Route
              path="/support-requests"
              element={
                <PrivateRoutes element={<CustomerSupportManagement />} />
              }
            />
            <Route
              path="/support-requests/query"
              element={
                <PrivateRoutes element={<AddOrUpdateCustomerSupport />} />
              }
            />
            <Route
              path="/notification-management"
              element={<PrivateRoutes element={<NotificationManagement />} />}
            />
            <Route
              path="/blog-management"
              element={<PrivateRoutes element={<BlogManagement />} />}
            />
            <Route
              path="/gallery-management"
              element={<PrivateRoutes element={<GalleryManagement />} />}
            />
            <Route
              path="/broadcast-management"
              element={<PrivateRoutes element={<BroadcastManagement />} />}
            />
            <Route
              path="/password-policy"
              element={<PrivateRoutes element={<PasswordPolicy />} />}
            />

            <Route
              path="/form_builder"
              element={<PrivateRoutes element={<FormBuilder />} />}
            />

            <Route
              path="/tenants"
              element={<PrivateRoutes element={<TenantManagement />} />}
            />

            <Route
              path="/tenants/:tenantId"
              element={<PrivateRoutes element={<TenantDetails />} />}
            />

            <Route
              path="/projects/:projectId"
              element={<PrivateRoutes element={<ProjectDetails />} />}
            />
          </Routes>
        </main>
      </div>
    </Suspense>
  );
}

export default App;
