
import React from "react";
import pro1 from "../../assets/pro1.png";
import pro2 from "../../assets/pro2.png";
import pro3 from "../../assets/pro3.png";
import pro4 from "../../assets/pro4.png";
import pro5 from "../../assets/pro5.png";

export default function Port() {
  return (
    <div className="py-24 px-6 md:px-40 w-screen bg-background">
      {/* العنوان */}
      <div className="text-center mb-12">
        <h2 className="text-[42px] text-white mb-4">
          My <span className="text-primary">Portfolio</span>
        </h2>
        <p className="text-textSecondary w-full md:w-[461px] h-[81px] text-[16px] m-auto">
          There are many variations of passages ofLorem Ipsum available, but the
          majority havesuffered alteration in some form, by injected humour,
        </p>
      </div>

      {/* الصور */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        {/* الصورة الكبيرة على الشمال */}
        <div className="flex-1">
          <img
            src={pro1}
            alt="Main Portfolio"
            className="w-full md:h-[500px] object-cover rounded-2xl shadow-lg border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out"
          />
        </div>

        {/* الصور الأربعة على اليمين */}
        <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4 h-[500px]">
          <img
            src={pro2}
            alt="Portfolio 2"
            className="w-full h-full object-cover rounded-2xl shadow-lg border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out"
          />
          <img
            src={pro3}
            alt="Portfolio 3"
            className="w-full h-full object-cover rounded-2xl shadow-lg border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out"
          />
          <img
            src={pro4}
            alt="Portfolio 4"
            className="w-full h-full object-cover rounded-2xl shadow-lg border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out"
          />
          <img
            src={pro5}
            alt="Portfolio 5"
            className="w-full h-full object-cover rounded-2xl shadow-lg border-4 border-transparent hover:border-primary transition-all duration-500 ease-in-out"
          />
        </div>
      </div>
    </div>
  );
}
