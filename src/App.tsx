import Buttom from './components/ui/Buttom';
import ErrorMessage from './components/ui/ErrorMessage';
import Input from './components/ui/input';
import { formInputsList, productList } from './data';
import type { IProduct } from './interfaces';
import { productValidation } from './validation';
import ProductCard from 'e:/react_projects/project_02/src/components/ProductCard.tsx';
import Module from 'e:/react_projects/project_02/src/components/ui/Module.tsx';
import { useState, type ChangeEvent, type FormEvent } from 'react';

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

  const [product, setProduct] = useState<IProduct> (defaultProductObject);
  const [errors, setErrors] = useState({title: "", description: "", imageURL: "", price: ""})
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

   console.log("SEND THIS PRODICT TO OUR SERVER")
  }

  /* __________ Renders __________ */

    const renderProductList = productList.map(product => <ProductCard key={product.id} product= {product} />)

    const renderFormInputList = formInputsList.map(input => 
    <div className='flex flex-col' key={input.id}>
    <label htmlFor={input.id} className='ml-1 text-sm font-medium text-gray-700'>{input.label}</label>
    <Input type='text' id={input.id} name={input.name} value={product[input.name]} onChange={onChangeHandler} />
   <ErrorMessage msg={errors[input.name]}/>
    </div>);
   


  

  return (
    <main className="container mx-auto">
      <Buttom className='bg-indigo-700 hover:bg-indigo-800' onClick={open}>Add</Buttom>
      <div className="m-5 p-2 rounded-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gird-cols-4 gap-4 ">
        {renderProductList}
        
      </div>
      
      <Module isOpen={isOpen} close={close} title="ADD NEW PRODUCT">
        <form className="space-y-3" onSubmit={submitHandler}>
          {renderFormInputList}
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
