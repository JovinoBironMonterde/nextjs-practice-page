import { ButtonHTMLAttributes } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/solid";

type FontWeight =
  | "font-normal"
  | "font-medium"
  | "font-semibold"
  | "font-bold"
  | "font-extrabold";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fontWeight?: FontWeight;
  showChevron?: boolean;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fontWeight = "font-semibold",
  showChevron = false,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer hover:bg-gray-300 hover:text-[#0f1f4a]";

  const variants = {
    primary: "bg-gray-100 text-[#1F3262] border border-[#a2a3a5]",
    secondary: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-600",
    outline:
      "border border-gray-300 text-gray-900 hover:bg-gray-100 focus:ring-gray-400",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4",
    lg: "h-12 px-6 text-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${fontWeight} ${className}`}
      {...props}
    >
      {children}

      {showChevron && (
        <ChevronRightIcon className="h-4 w-4 shrink-0" />
      )}
    </button>
  );
}
