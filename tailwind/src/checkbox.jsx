import React, { useState } from "react";

const CheckBox = () => {
  const [check, setCheck] = useState({
    name: false,
    email: false,
    password: false,
    fName: "",
    address: "",
    pass: "",
  });

  const handleChnage = (e) => {
    const { name, checked, value, type } = e.target;
    setCheck((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(check);
  };

  return (
    <>
      <div className='h-screen justify-center items-center flex flex-col gap-5'>
      <div className="text-3xl text-blue-800 p-2">CheckBox</div>
        

      <form onSubmit={handleSubmit} className="flex flex-col text-[28px] text-gray-900 border w-100  pl-4 rounded-2xl  hover:scale-105  ">
        
        <div>
          <label >name</label>

          <input
            type="checkbox"
            checked={check.name}
            onChange={(e) => handleChnage(e)}
            name="name"
          />
        </div>
        <div>
          <label>F-Name</label>
          <input
            type="text"
            placeholder="name"
            value={check.fName}
            name="fName"
            onChange={(e) => handleChnage(e)}
          />
        </div>
        <div>
          <label>email</label>
          <input
            type="checkbox"
            checked={check.email}
            onChange={(e) => handleChnage(e)}
            name="email"
          />
        </div>
        <div>
          {/* <label>Address</label> */}
          <input
            type="text"
            placeholder="address"
            value={check.address}
            name="address"
            onChange={(e) => handleChnage(e)}
          />
          
          <label>password</label>
          <input
            type="checkbox"
            checked={check.password}
            onChange={(e) => handleChnage(e)}
            name="password"
          />
        </div>
        <div>
          {/* <label>Pass</label> */}
          <input
            type="text"
            placeholder="password"
            value={check.pass}
            name="pass"
            onChange={(e) => handleChnage(e)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
  </div>
    </>
  );
};

export default CheckBox;