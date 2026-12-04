import { useState } from "react";

function App() {

  let [counter , setCounter] = useState(1)

  let sumNum = () => {

    counter = counter + 1;
    setCounter(counter)

  }

  let subNum = () => {

    counter = counter - 1;
    setCounter(counter)

  }

  return (
    <>
      <div className="w-[100%] flex justify-center items-center h-[90vh]">
        <div className="h-[200px] w-[150px] bg-black text-white flex flex-col justify-center items-center gap-5">
          <h1 className="font-bold">Counter : {counter}</h1>
          <button className="w-20 p-1 bg-red-400 font-mono rounded-sm hover:bg-red-500 duration-200" onClick={sumNum} >Sum</button>
          <button className="w-20 p-1 bg-blue-400 font-mono rounded-sm hover:bg-blue-500 duration-200" onClick={subNum} >Sub</button>
        </div>
      </div>
    </>
  );
}

export default App;
