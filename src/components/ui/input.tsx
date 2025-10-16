import type { InputHTMLAttributes } from 'react';

interface Iprops extends InputHTMLAttributes<HTMLInputElement> {

}
const Input = ({...rest}: Iprops) => {
  return (

    <input className='rounded-md border-1 border-gray-300
      shadow-md focus:border-indigo-500 focus:outline-none
       focus:ring-1 focus:ring-indigo-500 px-3 py-2 caret-indigo-500 caret text-md 
       ' 
      {...rest} />

  )
}

export default Input;