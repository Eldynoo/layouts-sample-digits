import React from "react";
import{ Metadata } from "next"
import { title } from "./ujian_544241169";

export const metadata: Metadata = {
  title: title.title,
  description: title.description,
};


export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-500 to-blue-800 p-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-10 text-blue-300 drop-shadow-lg">
          Muhammad Eldyno Brimulya
        </h1>

        <div className="flex justify-center gap-6 mb-6 flex-wrap">
          <div className="bg-white rounded-xl shadow-md w-64 h-94"></div>
          <div className="bg-white rounded-xl shadow-md w-64 h-94"></div>
        </div>

        <div className="flex justify-center gap-6 flex-wrap">
          <div className="bg-white rounded-xl shadow-md w-64 h-94"></div>
          <div className="bg-white rounded-xl shadow-md w-64 h-94"></div>
          <div className="bg-white rounded-xl shadow-md w-64 h-94"></div>
        </div>
      </div>
    </main>
  );
}
