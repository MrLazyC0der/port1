import React from "react";

export default function Contact() {
  return (
    <div className="w-screen bg-background py-24 px-6 md:px-40">
      {/* Header */}
      <div className="text-center  mb-12">
        <h2 className="text-[42px] text-primary mb-4">
          Contact <span className=" text-white">Me</span>
        </h2>
        <p className="text-textSecondary text-base md:text-lg max-w-xl mx-auto ">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-12">
        {/* Left Column: Contact Info */}
        <div className="flex-1 flex flex-col justify-center gap-y-16 gap-4 text-textSecondary">
          <p>
            <span className="font-semibold text-primary mr-5">Address:</span> 23
            S 80 Road, Benedict, NE, 68316, United States
          </p>
          <p>
            <span className="font-semibold text-primary mr-5">Phone:</span>{" "}
            +01090768249
          </p>
          <p>
            <span className="font-semibold text-primary mr-5">E-mail:</span>{" "}
            engabdallahmo@icloud.com
          </p>
          <p>
            <span className="font-semibold text-primary mr-5">Website:</span>{" "}
            www.abc.xyz.com
          </p>
        </div>

        {/* Right Column: Contact Form */}
        <div className="flex-1">
          {" "}
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
            />
            <textarea
              placeholder="Message"
              className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary resize-none h-32"
            />
            <input
              type="text"
              placeholder="Phone"
              className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
            />
            <input
              type="email"
              placeholder="E-mail"
              className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="Website"
              className="w-full bg-background border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="bg-primary text-black px-6 py-3 rounded-lg text-lg font-medium hover:bg-primary/80 transition-all"
            >
              Contact us
            </button>
          </form>
        </div>
      </div>
     
    </div>
  );
}
