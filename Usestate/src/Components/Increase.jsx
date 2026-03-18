import { useState } from "react";

const Increase = () => {
  const [Number, setNumber] = useState(0);

  // usestate variable define karva
  // Number ==> read only value
  // setNumber ==> write only value (value change karva mate)

  console.log(Number);

  function increaseNum() {
    setNumber(Number + 5);
  }

  function decreaseNum() {
    if (Number !== 0) return setNumber(Number - 5);
  }

  function resetNum() {
    setNumber(0);
  }

  return (
    <>
      <section>
        <h1 className="text-4xl text-center mt-10 font-extrabold">
          UseState == change value of variable
        </h1>

        <p className="text-3xl text-center font-bold my-4">
          Increase and Decrease counter
        </p>

        <div className="w-72 h-72 bg-[#222] text-white rounded-xl px-4 items-center flex justify-center text-[10rem] font-bold mx-auto">
          {Number}
        </div>

        <div className="flex items-center justify-center gap-6 py-6">
          <button
            className="py-4 px-8 text-3xl rounded-lg bg-[#555] active:scale-95 transition active:bg-amber-500"
            onClick={increaseNum}
          >
            Increase
          </button>

          <button
            className="py-4 px-8 text-3xl rounded-lg bg-[#555] active:scale-95 active:bg-amber-500 transition"
            onClick={decreaseNum}
          >
            Decrease
          </button>

          <button
            className="py-4 px-8 text-3xl rounded-lg bg-[#555] active:scale-95 active:bg-amber-500 transition"
            onClick={resetNum}
          >
            Reset
          </button>
        </div>
      </section>
    </>
  );
};

export default Increase;