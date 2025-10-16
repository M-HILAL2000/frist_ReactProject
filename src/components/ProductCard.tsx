import type { IProduct } from "../interfaces";
import { txtSlicer } from "../Utils/functions";
import Image from "./Image";
import Buttom from "./ui/Buttom";

interface Iprops {
   product: IProduct;
}
const ProductCard = ({product}: Iprops) => {
  const {title, description, imageURL, category, price} = product
  return (
    <div className=" max-w-sm md:max-w-lg mx-auto md:max-0 border rounded-md p-2 flex flex-col">
      <Image imageURL={imageURL}
            alt="image product" className="rounded-md h-40"/>
      <h3 className="my-4 text-xl font-bold">{title}</h3>
      <p>
        {txtSlicer(description, 100)}
      </p>
     <div className="flex items-center space-x-1 my-4">
     <span className="w-5 h-5 bg-indigo-600 rounded-full cursor-pointer"/>
      <span className="w-5 h-5 bg-red-600 rounded-full cursor-pointer"/>
      <span className="w-5 h-5 bg-green-600 rounded-full cursor-pointer"/>
      <span className="w-5 h-5 bg-yellow-600 rounded-full cursor-pointer"/>
     </div>
     <div className=" flex justify-between items-center">
      <span className="font-bold">${price}</span>
      <Image imageURL={category.imageURL}
      alt={category.name} className="w-10 h-10 rounded-full object-bottom"/>

     </div>

<div className="flex items-center justify-between space-x-2 my-4">
  <Buttom className="bg-indigo-700" onClick={() => {
    console.log('edit button clicked');
  }}>EDIT</Buttom>
  <Buttom className="bg-red-700">DELETE</Buttom>
</div>

    </div>
  );
};

export default ProductCard;
