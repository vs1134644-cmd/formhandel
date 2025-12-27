import React, { useState } from "react";

const ControllCom = () => {
  const [inputData, setInputData] = useState({
    name: "",
    email: "",
    password: "",
  });

  console.log(inputData);

  const handleChnage = (event) => {
    const { name, value } = event.target;
    setInputData({ ...inputData, [name]: value });
    // setInputData((prev) => ({
    //   ...prev,
    //   [name]: value,
    // }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputData);
  };
  return (
    <>
      <div className="text-center text-5xl mb-10">ControllCom</div>
      <div className="flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-3/12 border-2 p-5 bg-green-100"
        >
          <input
            type="text"
            placeholder="name"
            onChange={(e) => handleChnage(e)}
            className="border p-2 rounded"
            value={inputData.name}
            name="name"
          />
          <input
            type="text"
            placeholder="email"
            onChange={(e) => handleChnage(e)}
            className="border p-2 rounded"
            value={inputData.email}
            name="email"
          />
          <input
            type="text"
            placeholder="password"
            onChange={(e) => handleChnage(e)}
            className="border p-2 rounded"
            value={inputData.password}
            name="password"
          />
          <button className="bg-amber-500 px-12 rounded-3xl p-3" type="submit">
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default ControllCom;
