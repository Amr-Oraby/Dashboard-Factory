import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ApiError } from "@/lib/apiClient";
import { removeToken, setToken } from "@/lib/auth";
import { toast } from "@/lib/toast";
import { loginRequest, logoutRequest } from "./api";
import type { LoginPayload, LoginResponse } from "./types";

export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation("auth");

  return useMutation<LoginResponse, ApiError | Error, LoginPayload>({
    mutationFn: loginRequest,
    onSuccess: async (data) => {
      if (data.token) {
        setToken(data.token);
      }
      await queryClient.invalidateQueries();
      toast.success(
        data.message ||
          t("loginSuccess", { defaultValue: "Signed in successfully" }),
      );
      navigate("/", { replace: true });
    },
    onError: (error) => {
      toast.error(
        error.message ||
          t("loginError", { defaultValue: "Failed to sign in" }),
      );
    },
  });
}

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation("auth");

  return useMutation<void, ApiError | Error, void>({
    mutationFn: logoutRequest,
    onSuccess: () => {
      removeToken();
      queryClient.clear();
      toast.success(
        t("logoutSuccess", { defaultValue: "Signed out successfully" }),
      );
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      removeToken();
      queryClient.clear();
      toast.error(
        error.message ||
          t("logoutError", { defaultValue: "Signed out with warnings" }),
      );
      navigate("/login", { replace: true });
    },
  });
}
