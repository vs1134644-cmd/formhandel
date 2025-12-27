
// import React, { useState } from "react";

// const App = () => {
//   const [color,setColor]= useState();

//   const [person, setPerson] = useState({ name: "Vijay", age: 19 });
//   // const [open,setopen] = useState(false);


//   return (
//       <div className={`h-screen bg-${color} flex items-end justify-center gap-4 py-10`}>
//        <div className=" display-flex flex-col text-center items-center gap-4 mt-10">
//         <h1 className="text-4xl font-bold text-black">Name: {person.name}</h1>
//         <h2 className="text-3xl font-semibold text-black">Age:{person.age}</h2> 
//         <button onClick={() => setPerson({...person, age: person.age + 1})}
//           className="bg-blue hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300">
//             Increment Age

//         </button>
//         <button onClick={() => setPerson({...person, age: person.age - 1})}
//           className="bg-blue hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300">
//             Dicrement Age


//         </button>
//          <button onClick={() => setPerson({...person, age: person.age = 0})}
//           className="bg-blue hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300">
//             Reset Age


//         </button>

//        </div>



//         <div className="flex gap-3">
//       <button onClick={() => setColor("purple-500")}  className="bg-pink-500 text-white rounded-2xl p-5 hover:scale-105 transition-transform duration-300 "> purple</button>
//       <button onClick={() => setColor("blue-500")}  className="bg-blue-500 text-white rounded-2xl p-5 hover:scale-105 transition-transform duration-300 ">blue </button>
//       <button onClick={() => setColor("amber-500")} className="bg-yellow-500 text-white rounded-2xl p-5 hover:scale-105 transition-transform duration-300 ">amber</button>
//       <button onClick={() => setColor("gray-500")}  className="bg-purple-500  text-white rounded-2xl p-5 hover:scale-105 transition-transform duration-300 "> gray</button>
//       <button onClick={() => setColor("pink-500")} className="bg-gray-500 text-white rounded-2xl p-5 hover:scale-105 transition-transform duration-300 "> pink</button>

//         </div>
//     </div>




//     // <div>

//     //   <div className="h-screen bg-black/75 flex justify-center items-center">
//     //   <div className="w-[300px] h-[300px] bg-rose-300 relative p-3 rounded">
//     //     <button className="absolute t0p-2 right-2">❌</button>
//     //     <h1 className="text-center">Heading</h1>
//     //   </div>

//     //   </div>
//     //   <button className="p-5 bg-amber-500">Open</button>


//     // </div>
//   );
// };

// export default App;


// ****************************counter**************************


// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className=" h-screen flex justify-center items-center flexDirection-column ">

//       <div>

//         <h1 className=" text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300 text-center">Counter: {count}</h1>

//         <div style={{ display: "flex", gap: "10px" }}>
//           <button className="bg-gray-600 hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300" onClick={() => setCount(count + 1)}>Increment</button>
//           <button className="bg-gray-600 hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300" onClick={() => setCount(count - 1)}>Dicrement</button>
//           <button className="bg-gray-600 hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300" onClick={() => setCount(0)}>Reset</button>
//         </div>

//       </div>


//     </div>
//   );
// }

// export default App;



// *************************** input handel ********************

import React from 'react'
// import UncontrollInput from './components/UncontrollInput'
import ControllCom from './controllCom'
import CheckBox from './checkbox'
import Radio from './radio'

const App = () => {
  return (
    <div className='bg-conic-180 from-indigo-400 via-pink-500 to-indigo-400  h-screen'>
      {/* <UncontrollInput/> */}
      {/* <ControllCom/> */}
      <CheckBox/>
      {/* <Radio/> */}

    </div>
  )
}

export default App

