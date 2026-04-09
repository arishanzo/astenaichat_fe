'use client';

import { motion, AnimatePresence } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { User, Mail, Phone, FileText } from "lucide-react";
import React, { useState, Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


type ModalInputProps = {
     isOpen: boolean,
    setIsOpen: (value: boolean) => void,
    fields: { name: string, type: string, options?: string[], placeholder: string, label: string}[],
   setSavedForm: Dispatch<SetStateAction<Record<string,string>>>;
}



const ModalInput = ({isOpen, setIsOpen, fields, setSavedForm} : ModalInputProps) => {

    const [form, setForm] = useState(
        (fields ?? [] ).reduce((acc: Record<string, string>, field) => {
          acc[field.name] = "";
          return acc;
        }, {} as  Record<string, string>)  
    )
  
  
  const [setting, setSetting] = useState();;


    
const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
    };


const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
   setSavedForm({})
  
  setSavedForm(prev => ({
    ...prev,
    ...form,
  }));


   
      toast.success("Setting Berhasil disimpan", {
          position: "bottom-right",
          autoClose: 3000,
        });
    
      setTimeout(() => setIsOpen(false), 300);
  
   
  };

    return (


         <AnimatePresence>
      {isOpen && (
        <Dialog as={Fragment} open={isOpen} onClose={() => setIsOpen(false)}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ duration: 0.25 }}
              className="bg-neutral-900 border border-neutral-800 w-full max-w-md rounded-2xl shadow-xl p-6"
            >
              <Dialog.Title className="text-xl text-white font-semibold mb-4">
                Setting Target
              </Dialog.Title>

              <form onSubmit={handleSubmit} className="space-y-4">
                {fields?.map((field) => (
                  <div key={field.name} className="flex flex-col">
                    <label htmlFor={field.label} className="text-sm text-gray-400 mb-1">
                      <span className="capitalize">{field.label}</span>
                    </label>
                   
                   {field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      value={(form as Record<string, string>)[field.name] ?? ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="bg-neutral-800 border border-neutral-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                    />
                  ) : field.type === "email" ? (
                    <input
                      type="email"
                      id={field.name}
                      name={field.name}
                      value={(form as Record<string, string>)[field.name] ?? ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="bg-neutral-800 border border-neutral-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : field.type === "number" ? (
                    <input
                      type="number"
                      id={field.name}
                      name={field.name}
                      value={(form as Record<string, string>)[field.name] ?? ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="bg-neutral-800 border border-neutral-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) :  field.type === "select" ? (
                    <select
                      id={field.name}
                      name={field.name}
                      value={(form as Record<string, string>)[field.name] ?? ""}
                      onChange={handleChange}
                    
                      className="bg-neutral-800 border border-neutral-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Pilih opsi</option>
                      {field.options?.map((opt: string) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}

                    </select>
                  )
                  : (
                    <input
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={(form as Record<string, string>)[field.name] ?? ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="bg-neutral-800 border border-neutral-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}

                  </div>
                ))}


                {/* Buttons */}
                <div className="flex justify-end gap-2 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 bg-neutral-900 border border-neutral-800 text-white rounded-lg border"
                  >
                    Batal
                  </motion.button>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg"
                  >
                    Simpan
                  </motion.button>
                </div>
              </form>

            </motion.div>
          </motion.div>
        </Dialog>
      )}

    
    </AnimatePresence>
    )
}

export default ModalInput;
             
