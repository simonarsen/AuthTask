import { useRef } from "react";
import cn from "classnames";

import styles from "./TwoFactorInput.module.css";

interface TwoFactorInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  isError?: boolean;
}

const TwoFactorInput = ({
  length = 6,
  value,
  onChange,
  disabled,
  isError,
}: TwoFactorInputProps) => {
  const inputsRef = useRef<HTMLInputElement[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, i: number) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) return;

    const newValue = value.split("");
    newValue[i] = val[0];
    onChange(newValue.join(""));

    if (i < length - 1) {
      inputsRef.current[i + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    i: number
  ) => {
    if (e.key === "Backspace") {
      const newValue = value.split("");
      newValue[i] = "";
      onChange(newValue.join(""));
      if (i > 0) inputsRef.current[i - 1]?.focus();
    }
  };

  return (
    <div className={styles.twoFactorContainer}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el: HTMLInputElement | null): void => {
            inputsRef.current[i] = el!;
          }}
          value={value[i] || ""}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          maxLength={1}
          className={cn(styles.twoFactorInput, {
            [styles.errorInput]: isError,
          })}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

export default TwoFactorInput;
