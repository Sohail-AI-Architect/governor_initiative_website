"use client";

import React from "react";
import Navbar from "../components/Navbar";

/** Result lookup page (original UI preserved; demo-safe submit). */
const Result = () => {
  return (
    <div>
      <Navbar />
      <form
        action="#"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="mb-7 ml-[5%] mt-7 w-[90%] border border-gray-200 p-6 shadow-lg shadow-gray-400 md:ml-[30%] md:w-[40%]">
          <div className="mb-[20px] mt-[6%] flex w-[100%] flex-col">
            <h1 className="text-center text-[25px] font-extrabold text-[#044E83]">Grand Entrance Exam Result</h1>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="registrationNumber">Registration Number*</label>
            <input id="registrationNumber" name="registrationNumber" type="text" placeholder="Registration Number" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="cnicOrBForm">CNIC or B-Form Number*</label>
            <input id="cnicOrBForm" name="cnicOrBForm" type="text" placeholder="CNIC or B-Form Number" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] mt-[6%] flex w-full justify-center p-2 md:ml-[30%] md:w-[40%]">
            <button type="submit" className="w-full bg-[#044E83] p-[10px] font-extrabold text-white">Get Result</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Result;
