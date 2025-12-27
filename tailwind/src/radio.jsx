import React, { useState } from "react";

const Radio = () => {
  const [languege, setLanguahe] = useState("html");
  console.log(languege);

  const radioArr = ["html", "css", "js", "react", "python", "java", "c++"];
  console.log(radioArr);

  return (
    <>
      <div className=" text-[28px] text-red-900 w-30  gap-2  rounded-2xl hover:bg-blue-600 hover:scale-105 ">Radio</div>
      {radioArr.map((item, index) => ( 
        
        <div key={index} className=" m-4 flex justify-center items-center text-[16px] text-red-400 w-20 bg-gray-700 pl-2  rounded-2xl hover:bg-blue-600 hover:scale-105 ">
            
          <label className="mr-5" htmlFor="female">
            {item}
          </label>
          <input
            id="female"
            type="radio"
            value={item}
            name={item}
            checked={languege === item}
            onChange={(e) => setLanguahe(e.target.value)}
          />
          <br />
          <br />
        </div>
      ))}
    </>
  );
};

export default Radio;