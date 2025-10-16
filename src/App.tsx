import Buttom from './components/ui/Buttom';
import Input from './components/ui/input';
import { formInputsList, productList } from './data';
import ProductCard from 'e:/react_projects/project_02/src/components/ProductCard.tsx';
import Module from 'e:/react_projects/project_02/src/components/ui/Module.tsx';
import { useState } from 'react';

const App = () => {
  /* __________ STATE __________ */

    const [isOpen, setIsOpen] = useState(false);

  /* __________ HANDLER __________ */

  function open() {
      setIsOpen(true);
    }

  
    function close() {
      setIsOpen(false);
    }

  /* __________ Renders __________ */

   const renderProductList = productList.map(product => <ProductCard key={product.id} product= {product} />)

   const renderFormInputList = formInputsList.map(input => 
   <div className='flex flex-col'>
    <label htmlFor={input.id} className='ml-1 text-sm font-medium text-gray-700'>{input.label}</label>
    <Input type='text' id={input.id} name={input.name} />
   </div> );
  return (
    <main className="container mx-auto">
      <Buttom className='bg-indigo-700 hover:bg-indigo-800' onClick={open}>Add</Buttom>
      <div className="m-5 p-2 rounded-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gird-cols-4 gap-4 ">
        {renderProductList}
       
      </div>
      
      <Module isOpen={isOpen} close={close} title="Add A New Product">
         <form className="space-y-3">
         {renderFormInputList}
        <div className="flex items-center space-x-3">
        <Buttom className="bg-indigo-700 hover:bg-indigo-800">Submit</Buttom>
      <Buttom className="bg-gray-500 hover:bg-gray-400">Cancel</Buttom>
        </div>
        </form>

      </Module>
      

    </main>

  )
}

export default App;
