import type { HTMLAttributes } from "react";

interface Iprops extends HTMLAttributes<HTMLSpanElement> {
color: string;

}
const CircleColor = ({color, ...rest}: Iprops) => {
  return <span className="block bg-black w-5 h-5 hover:scale-110 transition rounded-full cursor-pointer mb-1" style={{backgroundColor: color}}
  {...rest}/>
  
}

export default CircleColor;