
import { useRef } from "react";

function OtpInput({ value, onChange, disabled = false }) {
  const inputRefs = useRef([]);

  const handleChange = (index, digit) => {
    if (!/^\d?$/.test(digit)) return;

    const otpArray = value.split("");
    otpArray[index] = digit;

    onChange(otpArray.join("").slice(0, 6));

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    onChange(pastedOtp);

    inputRefs.current[Math.min(pastedOtp.length, 5)]?.focus();
  };

  return (
    <div className="flex justify-between gap-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <input
          key={index}
          ref={(element) => (inputRefs.current[index] = element)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[index] || ""}
          disabled={disabled}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          className="h-12 w-12 rounded-lg border border-gray-300 text-center text-xl font-semibold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
        />
      ))}
    </div>
  );
}

export default OtpInput;
