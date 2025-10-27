
import React from "react";
import icon1 from "../../../public/icon/icon1.svg";
import icon2 from "../../../public/icon/icon2.svg";
import icon3 from "../../../public/icon/icon3.svg";

export default function Service() {
  return (
    <div className="py-24 px-6 md:px-40 w-screen bg-surface">
      <div className="text-center md:text-left mb-12">
        <h2 className="text-[42px] text-primary mb-4">
          
          <span className=" text-white">My</span> Service
        </h2>
        <p className="text-textSecondary text-base md:text-lg max-w-xl mx-auto md:mx-0">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-center">
        {/* كارد 1 */}
        <div className="bg-background border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out flex flex-col items-center text-center p-6 w-full sm:max-w-[300px] md:max-w-[350px] h-auto md:h-[342px] rounded-2xl shadow-lg">
          <img src={icon1} alt="Card 1" className="w-16 h-16 mb-4" />
          <h3 className="text-white font-bold mb-2 text-[26px] md:text-[26px] w-full md:w-[136px] h-auto md:h-[82px]">
            Digital Marketing
          </h3>
          <p className="text-textSecondary pt-4 md:pt-6 text-sm md:text-base w-full md:w-[286px] h-auto md:h-[108px]">
            There are many variations of passages ofLorem Ipsumavailable, but
            the majority havesuffered alteration in some
          </p>
        </div>

        {/* كارد 2 */}
        <div className="bg-background border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out flex flex-col items-center text-center p-6 w-full sm:max-w-[300px] md:max-w-[350px] h-auto md:h-[342px] rounded-2xl shadow-lg">
          <img src={icon2} alt="Card 2" className="w-16 h-16 mb-4" />
          <h3 className="text-white font-bold mb-2 text-[26px] md:text-[26px] w-full md:w-[136px] h-auto md:h-[82px]">
            Web Development
          </h3>
          <p className="text-textSecondary pt-4 md:pt-6 text-sm md:text-base w-full md:w-[286px] h-auto md:h-[108px]">
            There are many variations of passages ofLorem Ipsumavailable, but
            the majority havesuffered alteration in some
          </p>
        </div>

        {/* كارد 3 */}
        <div className="bg-background border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out flex flex-col items-center text-center p-6 w-full sm:max-w-[300px] md:max-w-[350px] h-auto md:h-[342px] rounded-2xl shadow-lg">
          <img src={icon3} alt="Card 3" className="w-16 h-16 mb-4" />
          <h3 className="text-white font-bold mb-2 text-[26px] md:text-[26px] w-full md:w-[204px] h-auto md:h-[82px]">
            Creative Graphic Design
          </h3>
          <p className="text-textSecondary pt-4 md:pt-6 text-sm md:text-base w-full md:w-[286px] h-auto md:h-[108px]">
            There are many variations of passages ofLorem Ipsumavailable, but
            the majority havesuffered alteration in some
          </p>
        </div>
      </div>
    </div>
  );
}
