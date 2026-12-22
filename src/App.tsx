import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GuestRoute, ProtectedRoute } from "@/components/protected-route";
import { AppearancePage } from "@/pages/AppearancePage";
import { CustomerShowPage } from "@/pages/customers/CustomerShowPage";
import { CustomersPage } from "@/pages/customers/CustomersPage";
import { CustomerUpdatePage } from "@/pages/customers/CustomerUpdatePage";
import { DesignPreviewPage } from "@/pages/DesignPreviewPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { OrderShowPage } from "@/pages/orders/OrderShowPage";
import { OrdersPage } from "@/pages/orders/OrdersPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { SettingsPage } from "@/pages/SettingsPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/show/:id" element={<OrderShowPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/customers/show/:id" element={<CustomerShowPage />} />
            <Route
              path="/customers/update/:id"
              element={<CustomerUpdatePage />}
            />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/appearance" element={<AppearancePage />} />
            <Route path="/design-preview" element={<DesignPreviewPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
