
import { BarChart, BookOpen, Briefcase, ClipboardCheck, Database, FileText, FlaskConical, GraduationCap, Headphones, Lightbulb, Megaphone, MonitorPlay, MonitorSmartphone, Package, Paintbrush, PenTool, School, Share2, ShoppingCart, Users } from "lucide-react";


const categories = [
  {
    name: "Pendidikan",
   icon: GraduationCap,
    sub: [
        
        { name: "Silabus", icon: FileText },       // dokumen kurikulum
        { name: "Materi", icon: BookOpen },        // bahan belajar
        { name: "Kursus Online", icon: MonitorPlay }, // pembelajaran digital
        { name: "Bank Soal", icon: Database },     // kumpulan soal
        { name: "Quiz / Ujian", icon: ClipboardCheck }, // evaluasi
        { name: "Research", icon: FlaskConical }   // penelitian
      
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

export default categories;