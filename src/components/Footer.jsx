import React from "react";
export const Footer1 = () => {
  return (
    <div>
      <div className="flex flex-col  items-center justify-evenly bg-white md:h-[560px] h-[472px] text-black w-full p-2 md:w-full">
        <button className="h-7 w-[115px] bg-gray-300 rounded-2xl shadow-2xl">
          Get in touch
        </button>
        <p className="text-black text-center w-full md:text-2xl ">
          What's next? Feel free to reach out to me if you're looking for a
          developer, have a query, or simply want to connect.
        </p>
        <div className="flex text-2xl items-center gap-2 font-bold">
          <img src="message.png" alt="" />
          <p>Tom@gmail.com</p>
          <img src="dup.png" alt="" />
        </div>
        <div className="flex text-2xl items-center gap-2 font-bold">
          <img src="call.png" alt="" />
          <p>+976 88888888</p>
          <img src="dup.png" alt="" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <p>Yoy may also find me on these platforms!</p>
          <div className="flex gap-4 ">
            <img className="h-9 w-9" src="muur.png" alt="" />
            <img className="h-9 w-9" src="twitter.png" alt="" />
            <img className="h-9 w-9" src="figma.png" alt="" />
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center justify-center bg-gray-50 text-black gap-3 w-full p-2 md:w-full">
        <img src="cicon.png" alt="" />
        <p>2024 | Greetings with ❤️️ from Ulaanbaatar !</p>
      </div>
    </div>
  );
};

export default Footer1;
