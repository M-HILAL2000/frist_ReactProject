import type { ReactNode } from "react";

interface Iprops extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  width?: "w-full" | "w-fit";
}
const Buttom = ({ children, className, width = "w-full", ...rest}: Iprops) => {
  return (
    <button
      className={`${className} ${width} p-2 rounded-md text-white font-bold cursor-pointer`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Buttom;
