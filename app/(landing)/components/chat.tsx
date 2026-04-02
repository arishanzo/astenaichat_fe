"use client";

import { Settings, Lightbulb, Send, ChevronDown, Brain, Star, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import ModalCategory from "./ui/modalCategory";
import ModalInput from "./ui/modalInput";

export default function ChatContent() {

  const fullText = "AstenAI";
  const [displayText, setDisplayText] = useState("");
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const[showModalInput, setShowModalInput] = useState(false);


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

  
useEffect(() => {
  let index = 0;

  const interval = setInterval(() => {
    index++;
    setDisplayText(fullText.slice(0, index));

   
    if (index > fullText.length) {
      index = 0; 
      setDisplayText(""); 
    }
  }, 400);

  return () => clearInterval(interval);
}, []);

  return (
    <div className=" md:pt-4 pt-12  z-0 md:pl-60 w-full bg-neutral-900 text-white flex flex-col items-center ">
      

      
      <div className=" w-full flex  mx-auto  md:left-1/5 pl-20 mb-16">
      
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
        {/* placeholder (nggak kelihatan tapi jaga ukuran) */}
        <h1 className="text-7xl md:text-9xl font-bold invisible">
          {fullText}
        </h1>

        {/* teks animasi */}
        <h1 className="absolute top-0 left-0 text-7xl md:text-9xl font-bold bg-gradient-to-r from-blue-300 to-purple-600 bg-clip-text text-transparent">
          {displayText}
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
      <div className="w-full max-w-3xl md:max-w-5xl bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col">
        
        {/* TOP ACTIONS */}
        <div className="flex justify-end items-center gap-3">
         

          <button 
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 md:text-sm text-xs">
          
           Category
             <ChevronDown size={14}/>
          </button>

       
            <button 
            onClick={()=> setShowModalInput(true)}
            className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition">
              <Settings size={18} />
            </button>

            <ModalInput isOpen={showModalInput} setIsOpen={setShowModalInput} />
         
        </div>

           <ModalCategory isOpen={isOpen} setIsOpen={setIsOpen} />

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
  className="w-full resize-none bottom-0 left-0  bg-transparent text-sm text-neutral-100 placeholder-neutral-400 focus:outline-none"
/>


        {/* BOTTOM ACTIONS */}
        <div className="flex flex-wrap justify-between items-center gap-3">

           <button 
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 md:text-sm text-xs">
            <ChevronDown size={14}/>
           Category
          </button>
         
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

    </div>
  );
}