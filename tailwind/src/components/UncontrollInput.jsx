import React, { useRef } from 'react'

const Uncontrolllnput = () => {
  const inputRef = useRef();
  const handlechange = () => {
    console.log(inputRef.current.value);
  };

  return (

    < >

      <div className='h-screen justify-center items-center flex gap-5'>


        <div className=' text-[18px] text-red-400 w-60 bg-gray-700 p-3 rounded-2xl hover:bg-blue-600 hover:scale-105 '>UncontrollInput</div>
        <input className='bg-gray-500 border-2 rounded-2xl w-70 p-3 '
          ref={inputRef}
          onChange={handlechange}
          type="text"
          placeholder='Enter your name' />
      </div>




    </>

  );
};

export default Uncontrolllnput
