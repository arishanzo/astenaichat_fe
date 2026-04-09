"use client";

import { Settings, Lightbulb, Send, ChevronDown, Brain, Star, Sparkles, EyeClosed, X, Folder, Globe, Plus, Target, Text, FileText, List } from "lucide-react";
import React, { useEffect, useState } from "react";
import ModalCategory from "./ui/modalCategory";
import ModalInput from "./ui/modalInput";
import { CloseButton } from "@headlessui/react";

import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import DataInputForm from "@/app/lib/dataInputForm";

type CategoryProps = {
  name: string;
  icon: ComponentType<LucideProps>;
};

const  ChatContent = () => {

  const fullText = "AstenAI";
  const [open, setOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [showModalInput, setShowModalInput] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [selectedBahasa, setSelectedBahasa] = useState('Id');

  const[selectedCategory, setSelectedCategory] = useState<CategoryProps[]>([]);


 const [messages, setMessages] = useState([
    { role: "assistant", content: "Halo 👋 Ada yang bisa saya bantu?" },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { role: "user", content: input },
      { role: "assistant", content: "Ini contoh respon AI modern 🚀" },
    ];

    setMessages(newMessages);
    setInput("");
  };

  const fieldsData = DataInputForm.find((item) => item.sub === (selectedCategory[0]?.name || ""));
  const fields = fieldsData?.fields ?? [];

  const [savedForm, setSavedForm] = useState<Record<string, string>>({});
  console.log(savedForm)
  

  return (
    <div className=" md:pt-4 pt-12  z-0 md:pl-60 w-full bg-neutral-900 text-white flex flex-col items-center ">
      

      
      <div className=" w-full flex  mx-auto  md:left-1/5  pl-20 mb-16">
      
  {/* Upgrade versi Desktop */}
  <div className=" flex z-0 left-1/2 transform -translate-x-1/2">
    <button
       onClick={() => setOpen(!open)}
      title="Unlock premium features"
      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-gradient-to-r hover:from-yellow-500 hover:to-orange-500 hover:text-black transition text-sm group"
    >
      <div className="flex items-center gap-2">
        <Brain size={16} className="text-neutral-300 group-hover:text-black" />
        <span>gpt-5-nano</span>
      </div>
        <ChevronDown size={14}/>
  
    </button>


    
 {open && (
          <div className="absolute mx-auto mt-12 w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-lg overflow-hidden z-50">
            <div className="p-2">
               <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-700 text-sm">
               <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-neutral-300 group-hover:text-black" />
                <span>gpt-5-nano</span>
              </div>
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-700 text-sm">
              <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-neutral-300 group-hover:text-black" />
              <span>Gemini</span>
            </div>
            </button>

            </div>
          </div>
        )}
  </div>

</div>


      {/* TITLE */}

  <h1 className="animate-bounce text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-300 to-purple-600 bg-clip-text text-transparent">
   
      ✨
      </h1>
    <div className="relative">
            <h1 className="text-7xl md:text-9xl font-bold invisible">
          {fullText}
        </h1>

      
        <h1 className="absolute top-0 left-0 text-7xl md:text-9xl font-bold bg-gradient-to-r from-blue-300 to-purple-600 bg-clip-text text-transparent">
          {fullText}
        </h1>
      </div>


      
      {/* SUGGEST TOPICS */}
      <div className="md:py-12 py-8 text-center mb-2">
        <p className="text-sm text-neutral-400 mb-6">✨ Pilih Topik</p>
        <div className="flex flex-wrap justify-center gap-3">
          {["Web Dev", "Digital Marketing", "Data Science", "UI/UX Design", "Lainnya"].map((item, i) => (
            <button
              key={i}
              className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-sm"
            >
              {item}
            </button>
          ))}
        </div>
      </div>


      {/* INPUT CARD */}
      <div className="w-full max-w-3xl md:max-w-5xl bg-neutral-900 border border-neutral-800 rounded-2xl p-4 shadow-xl space-y-4 flex flex-col">
        
        
        {/* TOP ACTIONS */}
        <div className="flex justify-between items-center gap-3">
         
         <div className="relative group">
          
          <button 
          onClick={() => setIsCategoryOpen(true)}
          title="Category"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700  text-xs cursor-pointer">
           <Plus size={14} />

           
           
          </button>

           
          </div>

      {/* Kanan: Set Kategory + Bahasa */}
      <div className="flex items-center gap-3">
      {/* Kiri: Tombol Tutorial */}
      <button
        onClick={() => console.log("Tutorial dibuka")}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs cursor-pointer"
      title="Tutorial"
      >
        <Lightbulb size={14} />
      
      </button>


  <div className="relative">

          {/* Tombol Bahasa */}
          <button
            onClick={() => setLanguageOpen(!languageOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs cursor-pointer"
           title="Bahasa"
          >
            <Globe size={14} />
            {selectedBahasa}
          </button>

            {/* Dropdown Bahasa (muncul di atas tombol) */}
        {languageOpen && (
          <div className="absolute bottom-full mb-2 right-0 bg-neutral-800 rounded-lg shadow-lg p-2">
            <button
              onClick={() => {
                setSelectedBahasa('Id');
                setLanguageOpen(false);
              }}
              className="block px-3 py-1.5 hover:bg-neutral-700 rounded-md text-xs cursor-pointer"
            >
              Indonesia
            </button>
            <button
              onClick={() => {
                setSelectedBahasa('Eng');
                setLanguageOpen(false);
              }}
              className="block px-3 py-1.5 hover:bg-neutral-700 rounded-md text-xs cursor-pointer"
            >
              English
            </button>
          </div>
        )}
        </div>
        </div>
         
        </div>

        {/* TEXTAREA */}
          <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            e.target.style.height = "auto"; // reset dulu
            e.target.style.height = e.target.scrollHeight + "px"; // sesuaikan tinggi
          }}
          onFocus={(e) => {
            e.target.scrollIntoView({ behavior: "smooth", block: "center" });
          }}

          placeholder="Type any topic"
          className="w-full resize-none bottom-0 left-0 py-2 p-2  bg-transparent text-sm text-neutral-100 placeholder-neutral-400 focus:outline-none"
        />

 
    
        {/* BOTTOM ACTIONS */}
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-2">

              {selectedCategory && selectedCategory.length > 0 ? (
                <>
              <div 
               title={selectedCategory[0].name}
              className="flex cursor-pointer items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 md:text-sm text-xs">
                {/* Icon kategori */}
                {React.createElement(selectedCategory[0].icon, { size: 16 })}
                <span
                className="truncate max-w-[20px] md:max-w-full"
              >
                {selectedCategory[0].name}
              </span>

                  {/* Tombol hapus kategori */}
              <button
                onClick={() => {
                  setSelectedCategory([]); // hapus kategori
                  setSavedForm({});
                }}
              >
                <X size={14} />
              </button>
              </div>
              

               <button
                onClick={() => setShowModalInput(true)}
                className="flex items-center gap-1 px-2 py-1 rounded  hover:bg-neutral-600 cursor-pointer"
              >
                <Target size={14} />
              <span className="text-xs">Setting</span>
              </button>

              

            

              </>
              ) : (
                <div className="px-3 py-1.5 md:text-sm text-xs text-gray-400">
                  {/* placeholder kosong  */}
                </div>
              )}

              
            </div>

                  


           <button
              onClick={handleSend}
              className="p-2 rounded-lg bg-white text-black hover:opacity-90 transition"
            >
              <Send size={16} />
            </button>
        </div>


      </div>

          {/* Hint */}
          <p className="text-xs text-neutral-500 mt-4 text-center">
          Product by <span className="font-bold">Devklit Team</span>
          </p>


          {/* Modal Category */}
          
       <ModalInput
            isOpen={showModalInput}
            setIsOpen={setShowModalInput}
            fields={fields}
            setSavedForm={setSavedForm}
          />
                    
                    
        <ModalCategory 
          isOpen={isCategoryOpen} 
          setIsOpen={setIsCategoryOpen} 
          setSelectedCategory={setSelectedCategory} 
          selected={selectedCategory}
          />


    </div>



  );
}

export default ChatContent