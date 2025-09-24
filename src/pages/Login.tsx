import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import cn from "classnames";
import useVerify2FA from "../hooks/useVerify2FA";
import symbolImg from "/public/pngs/Symbol.png";
import styles from "./Login.module.css";
import TwoFactorInput from "../components/TwoFactorInput/TwoFactorInput";
import type { LoginResponse } from "../types";
import { getNew2FACode } from "../api/fakeApi2FA";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"login" | "2fa">("login");
  const [error, setError] = useState<string | null>(null);
  const [seconds, setSeconds] = useState<number>(7);

  useEffect(() => {
    if (step === "2fa") {
      if (seconds <= 0) {
        return;
      }

      const interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [seconds, step]);

  const handleGetNewCode = () => {
    getNew2FACode();
    setCode("");
    setSeconds(60);
  };

  const { mutate: login, status: loginStatus, error: loginError } = useAuth();
  const {
    mutate: verify,
    status: verifyStatus,
    error: verifyError,
  } = useVerify2FA();

  const isLoading = loginStatus === "pending" || verifyStatus === "pending";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    login(
      { email, password },
      {
        onSuccess: (data) => {
          if ("requires2FA" in data && data.requires2FA) {
            setStep("2fa");
          } else {
            localStorage.setItem("token", (data as LoginResponse).token);
            navigate("/welcome");
          }
        },
      }
    );
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    verify(
      { email, code },
      {
        onSuccess: (data) => {
          localStorage.setItem("token", data.token);
          navigate("/welcome");
        },
        onError: (err) => setError(err?.message || "Wrong code"),
      }
    );
  };

  return (
    <div className={styles.login}>
      <div className={styles.header}>
        <img src={symbolImg} alt="symbol" className={styles.symbolImg} />
        <h5 className={styles.companyText}>Company</h5>
      </div>
      <h1 className={styles.singIn}>
        {step === "login"
          ? "Sign in to your account"
          : "Two-Factor Authentication"}
      </h1>
      {step === "2fa" && (
        <h5>Enter the 6-digit code from the Google Authenticator app</h5>
      )}
      {step === "login" && (
        <form noValidate onSubmit={handleLogin} className={styles.form}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className={cn(styles.input, styles.emailInput)}
            placeholder="Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className={cn(styles.input, styles.passwordInput)}
            placeholder="Password"
          />
          <button type="submit" className={styles.btn} disabled={isLoading}>
            {isLoading ? "Loading..." : "Log in"}
          </button>
        </form>
      )}
      {step === "2fa" && (
        <form noValidate onSubmit={handleVerify2FA} className={styles.form}>
          <TwoFactorInput
            value={code}
            onChange={setCode}
            disabled={isLoading}
            isError={!!error}
          />
          {(error || verifyError) && (
            <div className={styles.error}>
              {error || verifyError?.message || "Invalid code"}
            </div>
          )}
          {code.length === 6 ? (
            <button type="submit" className={styles.btn} disabled={isLoading}>
              Continue
            </button>
          ) : seconds > 0 ? (
            <span>Get a new code in {seconds} seconds</span>
          ) : (
            <button onClick={handleGetNewCode} className={styles.btn}>
              Get new
            </button>
          )}
        </form>
      )}
      {loginError && (
        <div className={styles.error}>
          {loginError?.message || "Something went wrong"}
        </div>
      )}{" "}
    </div>
  );
};

export default Login;
