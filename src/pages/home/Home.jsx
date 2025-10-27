import React from "react";
import heroImg from "../../assets/home-hero.png";

export default function Home() {
  return (
    <>
      <div className="py-24 px-6 md:px-40 w-screen bg-surface mt-[62px]">
        <div className="container-fluid flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-0">
          {/* القسم الأيسر (النصوص) */}
          <div className="text-section md:w-1/2 w-full flex flex-col justify-center items-center md:items-start text-center md:text-left gap-4">
            <p className="text-primary text-lg md:text-xl max-w-md">
              Hello, Welcome
            </p>

            <div className="py-6">
              <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight">
                Hi, I'm <span className="text-primary">Anderson</span>
              </h1>
              <p className="pt-3 text-textSecondary text-[16px] md:text-xl max-w-md">
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour,
              </p>
            </div>

            <button className="bg-primary text-black px-6 py-3 rounded-lg text-lg font-medium hover:bg-primary/80 transition-all">
              Contact us
            </button>
          </div>

          {/* القسم الأيمن (الصورة) */}
          {/* <div className="image-section flex justify-center md:justify-end md:w-1/2">
            <img
              src={heroImg}
              alt="Developer"
              className="w-[300px] md:w-[427px] rounded-4xl shadow-2xl object-cover   hover:border-primary hover:border-4 "
            />
          </div> */}
          <div className="image-section flex justify-center md:justify-end md:w-1/2 ">
            <img
              src={heroImg}
              alt="Developer"
              className="w-[300px] md:w-[427px] rounded-4xl shadow-2xl object-cover border-4 border-transparent hover:border-primary transition-all duration-1000 ease-in-out hover:bg-primary"
            />
          </div>
        </div>
      </div>
    </>
  );
}
