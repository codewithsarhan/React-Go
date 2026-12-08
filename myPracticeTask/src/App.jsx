import { useEffect } from "react";
import { useState } from "react";

function App() {


  useEffect(() => {
    document.body.classList.add("bg-blue-200" , "text-black");
  });


  let [counter , paskyCounter] = useState(1)

  let addNum = () => {

    
    
    paskyCounter(prevCounter => prevCounter + 1)
    paskyCounter(prevCounter => prevCounter + 1)
    paskyCounter(prevCounter => prevCounter + 1)
    paskyCounter(prevCounter => prevCounter + 1)

  }

  let subNum = () => {

    
    paskyCounter(counter)

  }

  return (

    <>
    
    <div className="w-[100%] h-[90vh] flex items-center justify-center">

  <div className="w-100 h-50 bg-blue-600 rounded-2xl flex items-center justify-center flex-col gap-8">

  <h1 className="font-extrabold text-3xl">Pasky Counter</h1> 

    <h3 className="font-bold">Counter : {counter}</h3>

  <div className="flex gap-10">

  <button className="bg-red-500 w-20 text-sm" onClick={addNum}>Add</button>
  <button className="bg-green-500 w-20 text-sm" onClick={subNum}>Sub</button>

  </div> 

  </div>    

    </div>

    </>

  )
}

export default App;
