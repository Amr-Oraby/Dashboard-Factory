import type { ReactElement, ReactNode } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getToken } from "@/lib/auth";

export interface RouteGuardProps {
  children?: ReactNode;
}

export function ProtectedRoute({ children }: RouteGuardProps): ReactElement {
  const location = useLocation();
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children ?? <Outlet />}</>;
}

export function GuestRoute({ children }: RouteGuardProps): ReactElement {
  const token = getToken();

  if (token) {
    return <Navigate to="/" replace />;
  }

  return <>{children ?? <Outlet />}</>;
}
