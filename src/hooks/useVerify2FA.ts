import { useMutation } from "@tanstack/react-query";
import type { LoginResponse, LoginError } from "../types";
import { verify2FA } from "../api/fakeApi2FA";

const useVerify2FA = () => {
  return useMutation<
    LoginResponse,
    LoginError,
    { email: string; code: string }
  >({
    mutationFn: ({ email, code }) => verify2FA(email, code),
  });
};

export default useVerify2FA;
