'use client';

import { motion, AnimatePresence } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { BookOpen, Briefcase, GraduationCap, LineChart, School, Users } from "lucide-react";

type ModalCategoryProps = {
    isOpen: boolean,
    setIsOpen: (value: boolean) => void,
}

const categories = [
  {
    name: "Bisnis",
    icon: Briefcase,
    sub: [
      { name: "Startup", icon: LineChart
       },
      { name: "Manajemen", icon: Users },
      { name: "Marketing", icon: BookOpen },
    ],
  },
  {
    name: "Pendidikan",
    icon: GraduationCap,
    sub: [
      { name: "Sekolah", icon: School },
      { name: "Kursus", icon: BookOpen },
      { name: "Pelatihan", icon: Users },
    ],
  },
];

const ModalCategory = ({ isOpen, setIsOpen }: ModalCategoryProps) => {


    return (

        <>
        <AnimatePresence>
            {isOpen && (
                <Dialog as={Fragment} open={isOpen} onClose={() => setIsOpen(false)}>

                      <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-8 md:p-0"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-neutral-900 border border-neutral-800 text-white w-full max-w-lg rounded-2xl shadow-xl p-6"
            >
                  <h2 className="text-xl font-semibold mb-4">
                Pilih Kategori
              </h2>

              <div className="space-y-6">
                {categories.map((cat, index) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {/* Main Category */}
                      <div className="flex items-center gap-3 text-lg font-medium">
                        <Icon className="w-5 h-5" />
                        {cat.name}
                      </div>

                      {/* Divider */}
                      <div className="border-b border-gray-200 my-2 py-2" />

                      {/* Sub Categories */}
                      <div className="grid grid-cols-2 gap-3 py-2">
                        {cat.sub.map((sub, i) => {
                          const SubIcon = sub.icon;
                          return (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-800 cursor-pointer"
                            >
                              <SubIcon className="w-4 h-4 text-white" />
                              <span className="text-sm">{sub.name}</span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Close Button */}
              <div className="mt-6 text-right">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-800 border border-neutral-800  text-white rounded-lg hover:bg-gray-700"
                >
                  Tutup
                </motion.button>
              </div>
                </motion.div>
                    </motion.div>
                </Dialog>

 
                
        )}
        </AnimatePresence>
        
        </>

    )

}

export default ModalCategory;