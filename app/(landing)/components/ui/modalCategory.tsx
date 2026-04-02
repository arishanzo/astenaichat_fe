'use client';

import { motion, AnimatePresence } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { BarChart, BookOpen, Briefcase, FileText, GraduationCap, Headphones, Lightbulb, LineChart, Megaphone, MonitorSmartphone, Package, Paintbrush, PenTool, School, Share2, ShoppingCart, Users } from "lucide-react";

type ModalCategoryProps = {
    isOpen: boolean,
    setIsOpen: (value: boolean) => void,
}

const categories = [
  {
    name: "Pendidikan",
   icon: GraduationCap,
    sub: [
      { name: "Silabus", icon: School },
      { name: "Materi", icon: BookOpen },
      { name: "Kursus Online", icon: BookOpen },
      { name: "Bank Soal", icon: Users },
      { name: "Quiz / Ujian", icon: Users },
      { name: "Riset & Penelitian", icon: BookOpen },
    ],
  },
  {
    name: "Bisnis",
    icon: Briefcase,
    sub: [
      {
      name: "Branding",
      icon: Paintbrush,       // lebih cocok untuk branding
    },
    {
      name: "CS",
      icon: Headphones,       // customer support
    },
    {
      name: "Marketing",
      icon: Megaphone,        // marketing campaign
    },
    {
      name: "Copywriting",
      icon: PenTool,          // menulis
    },
    {
      name: "Analyst",
      icon: BarChart,         // analisis data
    },
    {
      name: "Product",
      icon: Package,          // produk
    },
    {
      name: "Sales",
      icon: ShoppingCart,     // penjualan
    },
    {
      name: "Ads",
      icon: MonitorSmartphone,// iklan digital
    },
    {
      name: "HR",
      icon: Users,            // sumber daya manusia
    },
    {
      name: "Content",
      icon: FileText,         // konten tulisan
    },
    {
      name: "Ide Bisnis",
      icon: Lightbulb,        // ide/inovasi
    },
    {
      name: "Social",
      icon: Share2,           // sosial media
    },
    ],
  },
  
];

const ModalCategory = ({ isOpen, setIsOpen }: ModalCategoryProps) => {


    return (

        <>
      <AnimatePresence>
  {isOpen && (
    <Dialog as={Fragment} open={isOpen} onClose={() => setIsOpen(false)}>
      
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 p-4"
      >
        
        {/* Modal */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 40 }}
          transition={{ duration: 0.25 }}
          className="relative bg-neutral-900 border border-neutral-800 text-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] "
        >
          
          {/* Header */}
          <div className="p-6 pb-3">
            <h2 className="text-xl font-semibold">
              Pilih Kategori
            </h2>
          </div>

          {/* Scroll Container */}
          <div className="relative overflow-y-auto px-6 custom-scroll">
            
            {/* Fade top */}
            <div className="pointer-events-none sticky top-0 left-0 right-0 h-6 bg-gradient-to-b from-neutral-900 to-transparent z-10" />
            
            {/* Scrollable content */}
            {categories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  {/* Divider */}
                  <div className="border-b border-neutral-800 mb-4" />

                  {/* Main Category */}
                  <div className="flex items-center gap-3 py-4 text-gray-500 text-lg font-semibold">
                    <Icon className="w-5 h-5 text-gray-600" />
                    {cat.name}
                  </div>

                  {/* Sub Categories */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {cat.sub.map((sub, i) => {
                      const SubIcon = sub.icon;
                      return (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.96 }}
                          className="flex items-center gap-2 p-3 rounded-xl bg-neutral-800/40 hover:bg-neutral-700/60 transition cursor-pointer"
                        >
                          <SubIcon className="w-4 h-4 text-white" />
                          <span className="text-sm text-gray-200">
                            {sub.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="p-6 pt-3 text-right">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-gray-800 border border-neutral-700 rounded-lg hover:bg-gray-700 transition"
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