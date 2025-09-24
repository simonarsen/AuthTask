import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { LoginBody, LoginResponse, LoginError } from "../types";
import { loginApi } from "../api/fakeApiLogin";

type LoginResult = LoginResponse | { requires2FA: true };

const useAuth = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();

  return useMutation<LoginResult, LoginError, LoginBody>({
    mutationFn: (body) => loginApi(body),
    onSuccess: (data) => {
      if ("requires2FA" in data && data.requires2FA) return;

      const loginData = data as LoginResponse;

      qc.setQueryData(["user"], loginData.user);
      localStorage.setItem("token", loginData.token);
      navigate("/welcome");
    },
  });
};

export default useAuth;
