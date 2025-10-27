import Buttom from './components/ui/Buttom';
import CircleColor from './components/ui/CircleColor';
import ErrorMessage from './components/ui/ErrorMessage';
import Input from './components/ui/input';
import { colors, formInputsList, productList } from './data';
import type { IProduct } from './interfaces';
import { productValidation } from './validation';
import ProductCard from 'e:/react_projects/project_02/src/components/ProductCard.tsx';
import Module from 'e:/react_projects/project_02/src/components/ui/Module.tsx';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { v4 as uuid } from 'uuid';

const App = () => {

  const defaultProductObject: IProduct = {
    title: '',
    price: '',
    description: '',
    imageURL: '',
    colors: [],
    category: {
      name: '',
      imageURL: ''
    }
  }

  /* __________ STATE __________ */

  const [products, setProducts] = useState<IProduct[]>(productList);
  const [product, setProduct] = useState<IProduct> (defaultProductObject);
  const [errors, setErrors] = useState({title: "", description: "", imageURL: "", price: ""})
  const [tempColors, setTempColors] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  /* __________ HANDLER __________ */

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
    
  const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setProduct({
    ...product,
    [name]: value
    })
    setErrors({
    ...errors,
    [name]: ''
    })
  }

  const onCancel = (e: React.MouseEvent<HTMLButtonElement>) => {   
    e.preventDefault();
    setProduct(defaultProductObject);
    setTempColors([]);
    close();
  }

  const submitHandler = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const { title, description, imageURL, price } = product;

    const errors = productValidation({
      title,
      description,
      imageURL,
      price
  })
   const hasErrorMsg = Object.values(errors).some(value => value === '') && Object.values(errors).every(value => value === '');
   console.log(hasErrorMsg);

   if(!hasErrorMsg) {
    setErrors(errors);
    return
   }
  
   setProducts(prev => [{...product, id: uuid(), colors: tempColors}, ...prev]);

   setProduct(defaultProductObject);
   setTempColors([]);
   close();

  }

  /* __________ Renders __________ */  

    const renderProductList = products.map(product => <ProductCard key={product.id} product= {product} />)

    const renderFormInputList = formInputsList.map(input => 
    <div className='flex flex-col' key={input.id}>
    <label htmlFor={input.id} className='ml-1 text-sm font-medium text-gray-700'>{input.label}</label>
    <Input type='text' id={input.id} name={input.name} value={product[input.name]} onChange={onChangeHandler} />
    <ErrorMessage msg={errors[input.name]}/>
    </div>);
   
   const renderProductColors = colors.map(color => <CircleColor key={color} color={color} onClick={() => {

    if(tempColors.includes(color)) {
      setTempColors((prev) => prev.filter(item => item !== color))
      return;
    } 
      

    setTempColors((prev) => [...prev, color])
   }} />) 


  

  
  return (
    <main className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center md:space-y-0 mt-3 mx-7">
      <div className="text-4xl font-bold md:text-6xl">Latest<span className='text-red-500 font-bold text-4xl md:text-6xl'> Products</span></div>
      
      <button className='bg-indigo-700 hover:bg-indigo-800 p-2 rounded-md text-white font-bold mt-4' onClick={open}>Build Product</button>
      </div>
      <div className="m-5 p-2 rounded-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gird-cols-4 gap-4 ">
        {renderProductList}
        
      </div>   
      
      <Module isOpen={isOpen} close={close} title="ADD NEW PRODUCT"> 
        <form className="space-y-2" onSubmit={submitHandler}> 
          {renderFormInputList}

          <div className="flex items-center space-x-1 mt-5">{renderProductColors}</div>
          <div className="flex items-center space-x-1 flex-wrap mb-3"> 
          {tempColors.map((color) => <span key={color} style={{backgroundColor: color}} className="text-white text-center w-25 h-8 mb-1 rounded-md font-semibold py-1 px-2">
          {color}
          </span> )}
          </div>
          
          <div className="flex items-center space-x-3">
            <Buttom className="bg-indigo-700 hover:bg-indigo-800">Submit</Buttom>
            <Buttom className="bg-gray-500 hover:bg-gray-400" onClick={onCancel}>Cancel</Buttom>
          </div>
        </form>
      
      </Module>
      
      
    </main>

  )
}

export default App;
