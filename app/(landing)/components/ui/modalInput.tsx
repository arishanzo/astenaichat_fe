'use client';

import { motion, AnimatePresence } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { User, Mail, Phone, FileText } from "lucide-react";
import { useState } from "react";


type ModalInputProps = {
     isOpen: boolean,
    setIsOpen: (value: boolean) => void,
}

type FormInputProps = {
    name: string,
    email: string,
    phone: number,
    message: string,
}

const ModalInput = ({isOpen, setIsOpen} : ModalInputProps) => {

    const [form, setForm] = useState<FormInputProps>(
        {
            name: '',
            email: '',
            phone: 0,
            message: '',
        }
    )
const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  setForm({
    ...form,
    [e.target.name]: e.target.type === "number"
      ? Number(e.target.value) 
      : e.target.value
  });
};

const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(form);
    setIsOpen(false);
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
                {/* Name */}
                <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Nama"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full text-white outline-none text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full text-white outline-none text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    name="phone"
                    placeholder="No HP"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full text-white outline-none text-sm"
                  />
                </div>

                {/* Message */}
                <div className="flex items-start gap-3 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
                  <FileText className="w-4 h-4 text-gray-500 mt-1" />
                  <textarea
                    name="message"
                    placeholder="Pesan"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full outline-none text-white text-sm resize-none"
                    rows={3}
                  />
                </div>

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