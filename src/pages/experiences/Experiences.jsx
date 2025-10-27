
import React from "react";


export default function Experiences() {
  return (
    <div className="py-24 px-6 md:px-40 w-screen bg-surface">
      <div className="text-center md:text-left mb-12">
        <h2 className="text-[42px] text-white  mb-4">
          My
          <span className=" text-primary"> Experiences</span>
        </h2>
        <p className="text-textSecondary text-base md:text-lg max-w-xl mx-auto md:mx-0">
          There are many variations of passages ofLorem Ipsum available, but the
          majority havesuffered alteration in some form, by injected humour,
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-center">
        {/* كارد 1 */}
        <div className="bg-background   border-4 border-transparent text-white hover:border-primary transition-all duration-500 ease-in-out flex flex-col  text-start p-6 w-full sm:max-w-[300px] md:max-w-[400px] h-auto md:h-[303px] rounded-2xl shadow-lg">
          <p className=" text-[20px] font-medium">June-2002 - 2020</p>
          <h3 className="text-[41px] text-primary font-bold mt-2 mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
            UX/UI Designer
          </h3>
          <p className="text-[16px] font-medium mb-4">Figma</p>
          <p className="text-[16px] text-textSecondary">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form.
          </p>
        </div>

        {/* كارد 2 */}
        <div className="bg-background border-4 border-transparent  text-white hover:border-primary transition-all duration-500 ease-in-out flex flex-col  text-start p-6 w-full sm:max-w-[300px] md:max-w-[400px] h-auto md:h-[322px] rounded-2xl shadow-lg">
          <p className=" text-[20px] font-medium">June-2002 - 2020</p>
          <h3 className="text-[41px] w-auto text-primary font-bold mt-2 mb-2 whitespace-nowrap">
            Product Designer
          </h3>
          <p className="text-[16px] font-medium mb-4">Adobe Photoshop</p>
          <p className="text-[16px] text-textSecondary">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form.
          </p>
        </div>

        {/* كارد 3 */}
        <div className="bg-background border-4 border-transparent  text-white hover:border-primary transition-all duration-500 ease-in-out flex flex-col  text-start p-6 w-full sm:max-w-[300px] md:max-w-[400px] h-auto md:h-[303px] rounded-2xl shadow-lg">
          <p className=" text-[20px] font-medium">June-2002 - 2020</p>
          <h3 className="text-[41px] text-primary font-bold mt-2 mb-2 whitespace-nowrap w-auto">
            Graphic Designer
          </h3>
          <p className="text-[16px] font-medium mb-4">Adobe Photoshop</p>
          <p className="text-[16px] text-textSecondary">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form.
          </p>
        </div>
      </div>
    </div>
  );
}
