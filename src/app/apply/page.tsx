"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

/** Apply page form (original UI preserved; demo-safe submit + fixed links). */
const Apply = () => {
  return (
    <div>
      <Navbar />
      <form
        action="#"
        className="mb-[6%]"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="ml-[5%] mt-4 w-[90%] border border-gray-200 p-6 shadow-lg shadow-gray-400 md:ml-[30%] md:w-[40%]">
          <div className="mb-[20px] mt-[6%] flex w-[100%] flex-col">
            <h1 className="text-center text-[25px] font-extrabold text-[#044E83]">Student Course Registration Form</h1>
            <p className="text-center text-[14px]">
              Already applied?{" "}
              <Link href="https://mail.google.com" className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                Get Admit Card
              </Link>
            </p>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="fullName">Full Name*</label>
            <input id="fullName" name="fullName" type="text" placeholder="Full Name" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="fatherName">Father Name*</label>
            <input id="fatherName" name="fatherName" type="text" placeholder="Father Name" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="phone">Phone Number*</label>
            <input id="phone" name="phone" type="tel" placeholder="+92 | Phone Number" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="email">Email*</label>
            <div className="flex flex-row">
              <input id="email" name="email" type="email" placeholder="Email" className="w-[75%] rounded-s border border-slate-400 bg-gray-100 p-[10px]" />
              <button type="button" className="w-[25%] items-center justify-center rounded-e border border-slate-300 bg-[#044E83] p-[10px] text-center text-[15px] text-white">Send OTP</button>
            </div>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="otp">OTP*</label>
            <input id="otp" name="otp" type="text" placeholder="OTP" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="cnic">CNIC or B-Form Number*</label>
            <input id="cnic" name="cnic" type="text" placeholder="CNIC or B-Form Number" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="city">City*</label>
            <select name="city" id="city" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]">
              <option value="Karachi">Karachi</option>
              <option value="Lahore">Lahore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Quetta">Quetta</option>
            </select>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="dob">Date of Birth*</label>
            <input id="dob" name="dob" type="date" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]" />
          </div>
          <div className="flex w-[100%] flex-col">
            <label htmlFor="gender-male">Gender*</label>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-row justify-center gap-8 p-[10px]">
            <label className="flex items-center gap-2" htmlFor="gender-male">
              <input id="gender-male" name="gender" type="radio" value="Male" />
              <span>Male</span>
            </label>
            <label className="flex items-center gap-2" htmlFor="gender-female">
              <input id="gender-female" name="gender" type="radio" value="Female" className="border border-slate-400 p-[10px]" />
              <span>Female</span>
            </label>
          </div>
          <div className="mb-[20px] flex w-[100%] flex-col">
            <label htmlFor="qualification">Highest Qualification*</label>
            <select name="qualification" id="qualification" className="rounded-s rounded-e border border-slate-400 bg-gray-100 p-[10px]">
              <option value="Please Select">Please Select</option>
              <option value="Under Middle (Under grade8)">Under Middle (Under grade8)</option>
              <option value="Matric / O levels">Matric / O levels</option>
              <option value="Intermediate / A levels">Intermediate / A levels</option>
              <option value="Undergraduate (Bachelors)">Undergraduate (Bachelors)</option>
              <option value="Graduate (Masters)">Graduate (Masters)</option>
              <option value="Post-Graduate (Phd)">Post-Graduate (Phd)</option>
            </select>
          </div>
          <div className="mb-[20px] mt-[6%] flex w-[100%] flex-col">
            <button type="submit" className="bg-[#044E83] p-[10px] font-bold text-white">SUBMIT</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Apply;
