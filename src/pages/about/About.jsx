import React from "react";
import heroImg from "../../assets/about-hero.png";
export default function About() {
  return (
    <>
      
        <div  className="w-screen bg-background py-16 md:py-24 px-6 md:px-40 ">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1200px] mx-auto">
            {/* الصورة على الشمال */}
            <div className="relative border-[14px] hover:bg-primary border-primary rounded-4xl w-[300px] md:w-[427px] h-[300px] md:h-[427px] overflow-visible">
              <img
                src={heroImg}
                alt="Developer"
                className="w-full h-full rounded-4xl object-cover transform -translate-y-4 translate-x-4 z-10 transition-transform duration-800 ease-in-out hover:translate-y-0 hover:translate-x-0 hover:rounded-4xl "
              />
            </div>
            {/* النصوص */}
            <div className="text-section md:w-1/2 w-full flex flex-col justify-center items-center md:items-start text-center md:text-left gap-4">
              <h1 className="text-primary text-4xl md:text-5xl font-bold leading-tight">
                About Me
              </h1>
              <div className="py-4">
                <p className="pt-3 text-textSecondary text-[16px] md:text-xl max-w-md">
                  There are many variations of passages of Lorem Ipsum
                  available, but the majority have suffered alteration in some
                  form, by injected humour.
                </p>
                <p className="pt-3 text-textSecondary text-[16px] md:text-xl max-w-md">
                  Passages of Lorem Ipsum available, but the majority have
                  suffered alteration in some form, by injected humour.
                </p>
              </div>
              <button className="bg-primary text-black px-6 py-3 rounded-lg text-lg font-medium hover:bg-primary/80 transition-all duration-300 ease-in-out">
                Contact us
              </button>
            </div>
          </div>
        </div>
      
    </>
  );
}
{/*
 
  
  */}