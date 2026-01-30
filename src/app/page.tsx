'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { BookOpen, Users, Brain, Heart, School, Book, GraduationCap, Search, ChevronDown, ChevronRight, Menu, X, Star, Zap, Shield, Target, TrendingUp, Award, Lightbulb, Library, Download, FileText, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const sections = [
    { id: 'hero', title: 'Beranda', icon: BookOpen },
    { id: 'pendahuluan', title: 'Pendahuluan', icon: Users },
    { id: 'tinjauan', title: 'Tinjauan Pustaka', icon: Book },
    { id: 'dampak', title: 'Dampak Pemisahan', icon: Brain },
    { id: 'dinamika', title: 'Dinamika & Dilema', icon: Heart },
    { id: 'psikologis', title: 'Dinamika Psikologis', icon: School },
    { id: 'segregasi', title: 'Segregasi Gender', icon: GraduationCap },
    { id: 'fokus', title: 'Fokus Belajar', icon: Search },
    { id: 'ekosistem', title: 'Ekosistem Pedagogis', icon: Zap },
    { id: 'filosofi', title: 'Filosofi & Manfaat', icon: Shield },
    { id: 'glosarium', title: 'Glosarium', icon: Target },
    { id: 'referensi', title: 'Referensi', icon: Library },
    { id: 'download', title: 'Download Center', icon: Download },
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  const filteredContent = (content: string) => {
    if (!searchQuery) return content;
    const terms = searchQuery.toLowerCase().split(' ');
    return terms.some(term => content.toLowerCase().includes(term));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 sm:gap-2 sm:gap-3"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-bold text-slate-800 dark:text-white">KTI Pendidikan Homogen</h1>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">Kelompok 8 • 2026</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${activeSection === section.id
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                >
                  <section.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 inline" />
                  {section.title}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 sm:p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <div className="container mx-auto px-4 py-3 sm:py-4 flex flex-col gap-1.5 sm:gap-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`px-3 sm:px-4 py-2.5 sm:py-3 min-h-[44px] rounded-lg text-left flex items-center gap-2 sm:gap-3 transition-all ${activeSection === section.id
                      ? 'bg-emerald-500 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                  >
                    <section.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">{section.title}</span>
                    {activeSection === section.id && <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4 py-2 sm:py-3">
            <div className="relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari materi KTI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm sm:text-base text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        {activeSection === 'hero' && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <Badge className="mb-4 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 text-sm px-6 py-2">
                  Karya Tulis Ilmiah
                </Badge>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                  Dampak Pemisahan Siswa dan Siswi terhadap{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                    Perkembangan Psikologis Remaja
                  </span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                  Penelitian komprehensif tentang pendidikan homogen di Sekolah Islam
                </p>
              </motion.div>

              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-12"
              >
                <Card className="border-emerald-200 dark:border-emerald-800 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-white mb-1 sm:mb-2">6 Penulis</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Tim Kelompok 8</p>
                  </CardContent>
                </Card>

                <Card className="border-teal-200 dark:border-teal-800 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-white mb-1 sm:mb-2">10+ Bab</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Materi Lengkap</p>
                  </CardContent>
                </Card>

                <Card className="border-cyan-200 dark:border-cyan-800 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center">
                      <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-white mb-1 sm:mb-2">Psikologis</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Analisis Mendalam</p>
                  </CardContent>
                </Card>

                <Card className="border-emerald-200 dark:border-emerald-800 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                      <School className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-white mb-1 sm:mb-2">Islam</h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Pendekatan Terpadu</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
              >
                <button
                  onClick={() => scrollToSection('pendahuluan')}
                  className="p-4 sm:p-6 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white hover:shadow-2xl transition-all hover:-translate-y-1 flex items-center gap-3 sm:gap-4"
                >
                  <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8" />
                  <div className="text-left">
                    <p className="text-xs sm:text-sm opacity-90">Mulai Belajar</p>
                    <p className="text-base sm:text-lg font-bold">Lihat Materi</p>
                  </div>
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 ml-auto" />
                </button>

                <Card className="border-slate-200 dark:border-slate-700">
                  <CardContent className="p-4 sm:p-6">
                    <h4 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-white mb-3 sm:mb-4 flex items-center gap-2">
                      <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                      Penulis KTI
                    </h4>
                    <div className="space-y-2 sm:space-y-3">
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">1.</span> Cok Arbagus Anargya (XIA)
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">2.</span> Nevan Prataya Ramadhana (XIC)
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">3.</span> Aqilladio Arriziqa Andra Ghifara (XIA)
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">4.</span> Muyassaril Husni Al-Asrory (XIC)
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">5.</span> Salim Zulfi Al-Baihaqi (XIB)
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium">6.</span> Muhammad Syarif Attabi (XIB)
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Pendahuluan Section */}
        {activeSection === 'pendahuluan' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  BAB I
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  PENDAHULUAN
                </h2>
                <p className="text-base sm:text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Latar belakang, rumusan masalah, tujuan, dan manfaat penelitian
                </p>
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                {/* Kata Pengantar */}
                <Card className="border-amber-200 dark:border-amber-800">
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                      <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 dark:text-amber-400" />
                      Kata Pengantar
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose dark:prose-invert max-w-none space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-3 sm:py-6">
                    <p>
                      Puji syukur kepada Allah SWT karena telah memberikan rahmat dan hidayah-Nya sehingga saya bisa menyelesaikan karya tulis ini dengan baik dan tepat waktu. Saya membuat karya tulis ini untuk memenuhi tugas sekolah dan juga untuk menambah pengetahuan tentang bagaimana pemisahan siswa dan siswi mempengaruhi psikologi perkembangan remaja di sekolah Islam.
                    </p>
                    <p>
                      Pemilihan topik ini didasari oleh pengalaman pribadi penulis yang menyekolahkan pendidikan di sekolah dengan sistem pemisahan siswa dan siswi. Penulis ingin melihat secara jelas bagaimana kebijakan ini mempengaruhi perasaan, kehidupan sosial, dan kepercayaan diri remaja. Penulis akan menggunakan teori psikologi perkembangan untuk memahami hal ini lebih dalam.
                    </p>
                    <p>
                      Saya ingin mengucapkan terima kasih kepada guru pembimbing yang telah memberikan arahan dan motivasi. Saya juga berterima kasih kepada pihak sekolah karena telah memberikan fasilitas yang sangat membantu. Secara khusus, saya ingin mengucapkan terima kasih kepada orang tua saya atas doa dan dukungan moral yang selalu mereka berikan.
                    </p>
                    <p>
                      Penulis menyadari bahwa karya ini masih memiliki kekurangan karena keterbatasan pengetahuan dan pengalaman. Oleh karena itu, penulis sangat mengharapkan kritik dan saran yang membangun dari pembaca untuk perbaikan di masa mendatang.
                    </p>
                  </CardContent>
                </Card>

                {/* Latar Belakang */}
                <Card className="border-blue-200 dark:border-blue-800">
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                      Latar Belakang
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose dark:prose-invert max-w-none space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-3 sm:py-6">
                    <p>
                      Masa remaja merupakan fase perkembangan yang sangat penting bagi seorang individu karena adanya perubahan psikologis, emosional, dan sosial. Pada tahap ini, remaja mulai membentuk identitas diri, serta kemampuan dalam berinteraksi dengan lingkungan sekitarnya.
                    </p>
                    <p>
                      Dalam konteks Pendidikan, khususnya di sekolah Islam, diterapkan kebijakan pemisahan antara siswa dan siswi dalam kegiatan sehari-hari dengan tujuan untuk menjaga nilai-nilai keislaman dan mencegah teralihkannya fokus peserta didik pada hal-hal yang dapat mengganggu proses pembelajaran.
                    </p>
                    <p>
                      Namun, penerapan sistem tersebut menimbulkan beragam pandangan terkait psikologis remaja, baik dari aspek emosional, sosial dan kepercayaan diri peserta didik. Oleh karena itu, penelitian ini penting dilakukan untuk mengkaji dampak pemisahan siswa dan siswi terhadap perkembangan psikologis remaja dari berbagai aspek, khususnya di sekolah Islam.
                    </p>
                  </CardContent>
                </Card>

                {/* Rumusan Masalah */}
                <Card className="border-red-200 dark:border-red-800">
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                      <Target className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 dark:text-red-400" />
                      Rumusan Masalah
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-3 sm:py-6">
                    <ul className="list-disc list-inside space-y-2 sm:space-y-3">
                      <li>Apa dampak psikologis yang ditimbulkan dari pemisahan siswa dan siswi di sekolah Islam?</li>
                      <li>Mengapa sekolah islam harus memisahkan siswa dan siswi dalam kegiatan sehari-hari?</li>
                      <li>Bagaimana dampak pemisahan siswa dan siswi di sekolah Islam terhadap kemampuan interaksi sosial remaja terhadap lawan jenis?</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Tujuan */}
                <Card className="border-green-200 dark:border-green-800">
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                      Tujuan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-3 sm:py-6">
                    <ul className="list-disc list-inside space-y-2 sm:space-y-3">
                      <li>Mengetahui dampak psikologis yang ditimbulkan dari pemisahan siswa dan siswi di sekolah Islam</li>
                      <li>Mengetahui tujuan dari pemisahan siswa dan siswi dalam kegiatan sehari-hari</li>
                      <li>Mengetahui dampak dari pemisahan siswa dan siswi di sekolah Islam terhadap kemampuan interaksi sosial remaja terhadap lawan jenis</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Manfaat */}
                <Card className="border-purple-200 dark:border-purple-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 sm:gap-3">
                      <Lightbulb className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      Manfaat
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
                    <ul className="list-disc list-inside space-y-2">
                      <li>Melatih kemampuan membaca yang efektif</li>
                      <li>Melatih kemampuan untuk mencari informasi dari berbagai sumber</li>
                      <li>Meningkatkan kemampuan Analisa bacaan</li>
                      <li>Meningkatkan keterampilan bekerja sama dan membagi tugas</li>
                      <li>Melatih kemampuan untuk memverifikasi data dan fakta dalam suatu sumber</li>
                      <li>Sebagai referensi/acuan untuk penulisan selanjutnya</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>
        )}

        {/* Tinjauan Pustaka Section */}
        {activeSection === 'tinjauan' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  BAB II
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  TINJAUAN PUSTAKA
                </h2>
              </motion.div>

              {/* Mind Map Visualization */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <ImageIcon className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Peta Konsep Penelitian</h3>
                </div>
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <Image
                    src="/images/mind-map-notebooklm.png"
                    alt="Mind Map Penelitian KTI"
                    fill
                    className="object-contain hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-3 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Visualisasi hubungan antar konsep dalam penelitian ini (Sumber: NotebookLM)
                </p>
              </motion.div>

              <Tabs defaultValue="pemisahan" className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto mb-6 sm:mb-8">
                  <TabsTrigger value="pemisahan" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                    Pemisahan Siswa Siswi
                  </TabsTrigger>
                  <TabsTrigger value="perkembangan" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                    Perkembangan Psikologis
                  </TabsTrigger>
                  <TabsTrigger value="sekolah" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                    Sekolah Islam
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="pemisahan">
                  <Card className="border-teal-200 dark:border-teal-800">
                    <CardContent className="p-4 sm:p-6 md:p-8 prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300">
                      <p className="text-base sm:text-base sm:text-lg font-semibold mb-3 sm:mb-4">Pemisahan Siswa Siswi</p>
                      <p className="mb-3 sm:mb-4">
                        Penerapan <em>segregasi</em> siswa dan siswi di lembaga pendidikan Islam, seperti yang terjadi di beberapa Lembaga pendidikan di Indonesia, seringkali dilakukan dengan memisahkan kelas antara siswa laki-laki dan siswa perempuan. Kebijakan ini dipilih oleh sekolah untuk menciptakan lingkungan belajar yang lebih fokus dan kondusif, serta untuk menanamkan nilai-nilai akhlak Islam dengan meminimalisir gangguan interaksi lawan jenis.
                      </p>
                      <p className="mb-3 sm:mb-4">
                        Dalam praktiknya, pemisahan berdasarkan jenis kelamin dianggap dapat meningkatkan kedisiplinan dan motivasi belajar siswa karena mereka dapat lebih konsentrasi tanpa distraksi dari interaksi sosial yang tidak diinginkan.
                      </p>
                      <p>
                        <em>Segregasi</em> siswa dan siswi merujuk pada pemisahan sistematis individu berdasarkan jenis kelamin mereka, yang mengakibatkan perbedaan peran, tanggung jawab, serta peluang bagi laki-laki dan perempuan dalam berbagai konteks sosial.
                      </p>
                      <div className="mt-4 sm:mt-6 p-3 sm:p-3 sm:p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-800">
                        <h4 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400" />
                          Dua Pendapat yang Berbeda
                        </h4>
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex gap-2 sm:gap-3">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 flex-shrink-0 mt-1"></div>
                            <p className="text-sm"><strong>Pendapat Pendukung:</strong> Sistem ini akan mendukung cara belajar siswa berdasarkan jenis kelaminnya. Siswa dan siswi memiliki cara belajar yang berbeda berdasarkan kondisi biologis mereka.</p>
                          </div>
                          <div className="flex gap-2 sm:gap-3">
                            <div className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0 mt-1"></div>
                            <p className="text-sm"><strong>Pendapat Penentang:</strong> Sistem ini disinyalir dapat menimbulkan hubungan yang kaku dan tidak alami antara laki-laki dan perempuan. Terlebih mereka akan mengalami kehidupan nyatanya di luar sekolah yang juga tidak terpisah antara laki-laki dan perempuan.</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="perkembangan">
                  <Card className="border-teal-200 dark:border-teal-800">
                    <CardContent className="p-4 sm:p-6 md:p-8 prose dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300">
                      <p className="text-base sm:text-base sm:text-lg font-semibold mb-3 sm:mb-4">Perkembangan Psikologis Remaja</p>
                      <div className="space-y-4 sm:space-y-6">
                        <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                          <h4 className="font-semibold mb-2">1. Definisi Adolescence</h4>
                          <p>Menurut penelitian dan literatur psikologi perkembangan, remaja (<strong>adolescence</strong>) merupakan masa transisi dari anak-anak menuju dewasa yang ditandai dengan perubahan biologis, kognitif, psikososial, dan sosial-emosional.</p>
                        </div>
                        <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/30 rounded-lg">
                          <h4 className="font-semibold mb-2">2. Perubahan Psikologis</h4>
                          <p>Perubahan psikologis pada masa ini meliputi perkembangan emosi, kemampuan berpikir abstrak, dan pembentukan identitas personal.</p>
                        </div>
                        <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                          <h4 className="font-semibold mb-2">3. Perkembangan Sosial</h4>
                          <p>Selain itu, perkembangan psikologis remaja juga mengarah pada <strong>penetapan konsep diri serta pembentukan hubungan sosial yang kompleks</strong>, yang menjadi landasan bagi adaptasi sosial dan fungsi psikologis di masa dewasa.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="sekolah">
                  <Card className="border-teal-200 dark:border-teal-800">
                    <CardContent className="p-8 prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
                      <p className="text-base sm:text-lg font-semibold mb-4">Sekolah Islam</p>
                      <p className="mb-4">
                        Sekolah Islam Terpadu pada hakikatnya adalah sekolah yang mengimplementasikan konsep pendidikan Islam berlandaskan Al-Qur'an dan As-Sunnah.
                      </p>
                      <p className="mb-4">
                        Konsep operasional SIT merupakan akumulasi dari proses pembudayaan, pewarisan, dan pengembangan ajaran agama Islam, budaya, dan peradaban Islam dari generasi ke generasi. Istilah "Terpadu" dalam SIT dimaksudkan sebagai penguat (taukid) dari Islam itu sendiri. Maksudnya adalah Islam yang utuh menyeluruh, Integral, bukan parsial, syumuliah bukan juz'iyah.
                      </p>
                      <p className="mb-4">
                        Hal ini menjadi semangat utama dalam gerakan <em>da'wah</em> dibidang pendidikan ini sebagai "perlawanan" terhadap pemahaman sekuler, dikotomi, <em>juz'iyah</em>.
                      </p>
                      <div className="p-3 sm:p-4 bg-teal-50 dark:bg-teal-900/30 rounded-lg">
                        <p className="font-semibold">
                          Dalam aplikasinya SIT diartikan sebagai sekolah yang menerapkan pendekatan penyelenggaraan dengan memadukan pendidikan umum dan pendidikan agama menjadi satu jalinan kurikulum.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </motion.section>
        )}

        {/* Dampak Pemisahan Section */}
        {activeSection === 'dampak' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  BAB III
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  PEMBAHASAN MASALAH
                </h2>
                <p className="text-base sm:text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Dampak Pemisahan Siswa dan Siswi di Sekolah Islam
                </p>
              </motion.div>

              <Accordion type="single" collapsible className="w-full">
                {/* Dampak Positif */}
                <AccordionItem value="positif" className="border border-emerald-200 dark:border-emerald-800 rounded-xl mb-3 sm:mb-4">
                  <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-xl">
                    <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                        Dampak Positif
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <div className="space-y-4 sm:space-y-6">
                      {/* Meningkatkan Fokus Belajar */}
                      <Card className="border-emerald-200 dark:border-emerald-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-emerald-700 dark:text-emerald-300">
                            1. Meningkatkan Fokus Belajar
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Sejumlah penelitian menunjukkan bahwa pemisahan siswa dan siswi dapat meningkatkan konsentrasi belajar siswa. Berkurangnya interaksi dengan lawan jenis dapat mengurangi distraksi sosial yang umum terjadi pada masa remaja, sehingga siswa lebih fokus pada kegiatan akademik.
                        </CardContent>
                      </Card>

                      {/* Meningkatkan Kenyamanan Emosional */}
                      <Card className="border-emerald-200 dark:border-emerald-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-emerald-700 dark:text-emerald-300">
                            2. Meningkatkan Kenyamanan Emosional
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Lingkungan belajar yang homogen secara siswa dan siswi dapat menciptakan rasa aman dan nyaman bagi sebagian siswa. Hal ini membantu remaja mengekspresikan pendapat dan emosi tanpa rasa canggung atau takut dinilai oleh lawan jenis.
                        </CardContent>
                      </Card>

                      {/* Meningkatkan Kepercayaan Diri Akademik */}
                      <Card className="border-emerald-200 dark:border-emerald-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-emerald-700 dark:text-emerald-300">
                            3. Meningkatkan Kepercayaan Diri Akademik
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Pemisahan siswa dan siswi juga dikaitkan dengan meningkatnya kepercayaan diri siswa dalam proses pembelajaran. Siswa cenderung lebih berani bertanya, berpendapat, dan berpartisipasi aktif di kelas karena berkurangnya tekanan sosial.
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Dampak Negatif */}
                <AccordionItem value="negatif" className="border border-red-200 dark:border-red-800 rounded-xl mb-3 sm:mb-4">
                  <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl">
                    <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center flex-shrink-0">
                        <Target className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 dark:text-red-400" />
                      </div>
                      <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                        Dampak Negatif
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <div className="space-y-4 sm:space-y-6">
                      {/* Terbatasnya Kemampuan Interaksi Sosial */}
                      <Card className="border-red-200 dark:border-red-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-red-700 dark:text-red-300">
                            1. Terbatasnya Kemampuan Interaksi Sosial dengan Lawan Jenis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Salah satu dampak negatif yang ditemukan adalah terbatasnya kemampuan siswa dalam berinteraksi dengan lawan jenis. Hal ini dapat menyebabkan rasa canggung, malu, atau tidak percaya diri ketika siswa harus berhadapan dengan situasi sosial yang lebih beragam di luar lingkungan sekolah.
                        </CardContent>
                      </Card>

                      {/* Kesulitan Adaptasi di Lingkungan Sosial yang Campuran */}
                      <Card className="border-red-200 dark:border-red-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-red-700 dark:text-red-300">
                            2. Kesulitan Adaptasi di Lingkungan Sosial yang Campuran
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Remaja yang terbiasa dengan sistem pemisahan siswa dan siswi dapat mengalami kesulitan beradaptasi ketika memasuki jenjang pendidikan lanjutan atau dunia kerja yang menuntut interaksi antara laki-laki dan perempuan.
                        </CardContent>
                      </Card>

                      {/* Penguatan Stereotip Siswa dan Siswi */}
                      <Card className="border-red-200 dark:border-red-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-red-700 dark:text-red-300">
                            3. Penguatan Stereotip Siswa dan Siswi
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          Pemisahan siswa dan siswi berpotensi memperkuat stereotip terhadap peran dan karakteristik laki-laki maupun perempuan. Hal ini dapat mempengaruhi cara pandang siswa terhadap lawan jenis, baik secara emosional maupun sosial.
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Implementasi terhadap Perkembangan Psikologis Remaja */}
                <AccordionItem value="implikasi" className="border border-blue-200 dark:border-blue-800 rounded-xl">
                  <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl">
                    <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
                        <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                        Implikasi terhadap Perkembangan Psikologis Remaja
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <Card className="border-blue-200 dark:border-blue-800">
                      <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                        <p className="mb-4">
                          Berdasarkan uraian di atas, dapat disimpulkan bahwa pemisahan siswa dan siswi di lingkungan sekolah Islam memiliki implikasi yang kompleks terhadap perkembangan psikologis remaja.
                        </p>
                        <p>
                          Dampak positif dan negatif yang muncul sangat bergantung pada pola pembinaan sekolah, dukungan guru, serta kesiapan siswa dalam menghadapi interaksi sosial di luar lingkungan sekolah.
                        </p>
                      </CardContent>
                    </Card>
                  </AccordionContent>
                </AccordionItem>

                {/* Pemisahan siswa dan siswi di lembaga pendidikan Islam */}
                <AccordionItem value="lembaga" className="border border-purple-200 dark:border-purple-800 rounded-xl">
                  <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-xl">
                    <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                        <School className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                        Pemisahan siswa dan siswi di lembaga pendidikan Islam
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <div className="space-y-3 sm:space-y-4">
                      <Card className="border-purple-200 dark:border-purple-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-purple-700 dark:text-purple-300">
                            Landasan Filosofis dan Religius
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          <p className="mb-3">
                            Dalam islam ada sebuah konsep yang Bernama <strong>Khilwan</strong>, yaitu konsep dalam islam yang melarang keras laki-laki dan Perempuan berdua-duaan di tempat yang sepi atau tertutup baik secara fisik maupun dalam konteks digital.
                          </p>
                          <p>
                            Inilah konsep yang diterapkan di sekolah islam, untuk mencegah adanya interaksi berlebihan yang dapat memicu tindakan yang tidak beretika dan melanggar syariat islam. Konsep ini bertujuan untuk menjaga akhlak siswa dan siswi serta fokus pada pembentukan karakter sesuai dengan peran dan kodrat masing-masing dalam pandangan agama.
                          </p>
                          <p>
                            Pemisahan siswa dan siswi dapat meminimalisir gangguan asmara atau ketertarikan lawan jenis di usia remaja yang sejalan dengan konsep Khilwan.
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="border-purple-200 dark:border-purple-800">
                        <CardHeader className="pb-2 sm:pb-4">
                          <CardTitle className="flex items-center gap-2 text-sm sm:text-base text-purple-700 dark:text-purple-300">
                            Bentuk Implementasi
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm sm:text-base text-slate-700 dark:text-slate-300 px-4 sm:px-6 py-2 sm:py-6">
                          <p className="mb-2 sm:mb-3 font-semibold">Menurut berbagai sumber dan penelitian terdapat lebih dari 80.000 sekolah islam yang menerapkan pemisahan siswa dan siswi dengan implementasi sebagai berikut:</p>
                          <div className="space-y-3 sm:space-y-4 mt-3 sm:mt-4">
                            <div className="flex gap-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-purple-600 dark:bg-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                1
                              </div>
                              <div>
                                <p className="font-semibold">Pemisahan Ruang Fisik dan Kelas</p>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Siswa laki-laki dan Perempuan ditempatkan di ruang kelas yang berbeda selama proses pembelajaran. Siswa dan siswi juga mendapat fasilitas sekolah yang berbeda, beberapa sekolah memiliki kantor yang terpisah antara siswa dan siswi.</p>
                              </div>
                            </div>
                            <div className="flex gap-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-purple-600 dark:bg-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                2
                              </div>
                              <div>
                                <p className="font-semibold">Kebijakan Tenaga Pendidik</p>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Di Lembaga tertentu seperti pondok pesantren atau sekolah islam, guru laki-laki secara eksklusif hanya mengajar siswa laki-laki, dan guru Perempuan hanya mengajar siswi Perempuan.</p>
                              </div>
                            </div>
                            <div className="flex gap-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-purple-600 dark:bg-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                3
                              </div>
                              <div>
                                <p className="font-semibold">Program Kegiatan dan Ekstrakurikuler</p>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Kebanyakan sekolah islam mengadakan kegiatan-kegiatan yang dapat memperkuat spiritualitas siswa siswi seperti program Mabit (Malam Bina Iman dan Taqwa), ibadah berjamaah, dan juga Ketika berkegiatan diluar.</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </motion.section>
        )}

        {/* Dinamika & Dilema Section */}
        {activeSection === 'dinamika' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  DINAMIKA & DILEMA
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  Dinamika dan Dampak Pendidikan Homogen
                </h2>
                <p className="text-base sm:text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Landasan filosofis, keuntungan, serta tantangan pendidikan homogen
                </p>
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                <Card className="border-orange-200 dark:border-orange-800">
                  <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-4 sm:space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <p className="text-base sm:text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                      Berdasarkan poin-poin yang Anda sampaikan dan data dari sumber-sumber yang tersedia, dapat disimpulkan bahwa <strong>pemisahan gender dalam pendidikan (pendidikan homogen) adalah sebuah kebijakan pedagogis yang menawarkan keuntungan signifikan pada aspek akademik dan efektivitas diri, namun membawa tantangan serius pada kematangan sosial siswa.</strong>
                    </p>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="p-3 sm:p-3 sm:p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg border border-emerald-200 dark:border-emerald-800">
                        <h4 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                          <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                          1. Optimisasi Fokus Belajar dan Kesejahteraan Emosional
                        </h4>
                        <p>
                          Sumber mengonfirmasi bahwa lingkungan homogen <strong>meminimalisir distraksi sosial</strong> yang biasanya muncul dari interaksi lawan jenis pada masa pubertas. Ketiadaan lawan jenis di kelas mengurangi dorongan siswa untuk berperilaku berlebihan demi menarik perhatian, sehingga energi mereka dapat dialihkan sepenuhnya pada <strong>pengembangan intelektual dan spiritual</strong>. Hal ini menciptakan rasa aman secara psikologis dari tekanan penilaian lawan jenis.
                        </p>
                      </div>

                      <div className="p-3 sm:p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h4 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-blue-700 dark:text-blue-300 flex items-center gap-2">
                          <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                          2. Peningkatan Kepercayaan Diri dan Efektivitas Akademik
                        </h4>
                        <p>
                          Data penelitian menunjukkan bahwa <strong>sekitar 80% siswa merasa lebih percaya diri</strong> di lingkungan sekolah homogen. Siswa, terutama siswi, merasa lebih bebas untuk mengeksplorasi minat dan bakat (seperti di bidang sains atau kepemimpinan) tanpa terhambat oleh <strong>stereotip gender</strong> yang sering mendominasi kelas campuran.
                        </p>
                        <p className="mt-2 sm:mt-3">
                          Di sekolah homogen, guru juga lebih mudah menyesuaikan metode pengajaran yang responsif terhadap karakteristik gender tertentu, yang terbukti meningkatkan hasil belajar pada mata pelajaran seperti Matematika dan Sains.
                        </p>
                      </div>

                      <div className="p-3 sm:p-3 sm:p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-800">
                        <h4 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-amber-700 dark:text-amber-300 flex items-center gap-2">
                          <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                          3. Kendala dalam Kematangan Sosial dan Interaksi Lintas Gender
                        </h4>
                        <p>
                          Meskipun unggul secara akademik, pemisahan ini menyebabkan <strong>kurangnya pengalaman dalam "laboratorium sosial"</strong> yang nyata. Ketiadaan kontak langsung membuat siswa kehilangan kesempatan untuk memahami perspektif gender yang berbeda secara alami.
                        </p>
                        <p className="mt-2 sm:mt-3">
                          Dampaknya, alumni sekolah homogen sering kali mengalami rasa canggung, malu, atau kesulitan adaptasi saat harus memasuki lingkungan heterogen seperti perguruan tinggi atau dunia kerja di masa depan.
                        </p>
                      </div>

                      <div className="p-3 sm:p-3 sm:p-4 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800">
                        <h4 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-red-700 dark:text-red-300 flex items-center gap-2">
                          <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                          4. Penguatan Stereotip dan Risiko Perilaku Kontradiktif
                        </h4>
                        <p>
                          Pemisahan yang ketat tanpa diskusi gender yang inklusif berisiko memperkuat pandangan bias terhadap lawan jenis. Terdapat temuan bahwa jika pemisahan tidak dibarengi dengan pembekalan agama dan etika yang mendalam, hal tersebut justru dapat memicu <strong>peningkatan rasa penasaran dan agresivitas</strong> terhadap lawan jenis saat siswa berada di luar lingkungan sekolah.
                        </p>
                        <p className="mt-2 sm:mt-3">
                          Selain itu, siswa laki-laki di lingkungan homogen cenderung memiliki persepsi yang kurang positif terhadap kesetaraan gender karena jarang berdiskusi atau merasakan dampak diskriminasi secara langsung.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 sm:mt-6 p-3 sm:p-3 sm:p-4 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-xl border border-orange-300 dark:border-orange-700">
                      <h4 className="text-sm sm:text-base font-bold text-orange-800 dark:text-orange-200 mb-2 sm:mb-3">
                        Kesimpulan Akhir
                      </h4>
                      <p className="text-orange-900 dark:text-orange-100">
                        Pendidikan homogen efektif sebagai strategi jangka pendek untuk membangun karakter moral, kedisiplinan, dan prestasi akademik. Namun, agar tidak menghambat masa depan sosial siswa, lembaga pendidikan perlu mengintegrasikan kurikulum responsif gender dan menyediakan ruang interaksi sosial yang terarah guna memastikan siswa tetap memiliki keterampilan komunikasi lintas gender yang matang.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>
        )}

        {/* Dinamika Psikologis Section */}
        {activeSection === 'psikologis' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  DINAMIKA PSIKOLOGIS
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  Dinamika Psikologis Pendidikan Homogen
                </h2>
                <p className="text-base sm:text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Dampak psikologis terhadap identitas dan tantangan perkembangan sosial
                </p>
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                <Card className="border-pink-200 dark:border-pink-800">
                  <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-4 sm:space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <p className="text-base sm:text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                      Penerapan pemisahan gender di sekolah Islam, atau yang sering disebut sebagai <strong>pendidikan homogen</strong> (*single-sex education*), membawa berbagai dampak psikologis yang signifikan terhadap siswa, baik dari segi penguatan identitas maupun tantangan dalam perkembangan sosial.
                    </p>

                    <Accordion type="multiple" className="w-full">
                      {/* Peningkatan Kepercayaan Diri dan Pemberdayaan */}
                      <AccordionItem value="kepercayaan" className="border border-pink-200 dark:border-pink-800 rounded-xl mb-3 sm:mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center flex-shrink-0">
                              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                            <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              1. Peningkatan Kepercayaan Diri dan Pemberdayaan
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Bebas dari Stereotip:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Siswa, terutama siswi, merasa lebih bebas untuk mengeksplorasi minat dan bakat mereka tanpa adanya tekanan sosial dari stereotip gender yang sering muncul di lingkungan sekolah campuran.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Keberanian Berpendapat:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Dalam lingkungan homogen, siswa cenderung merasa lebih nyaman dan berani untuk mengemukakan pendapat serta terlibat aktif dalam diskusi kelas tanpa rasa takut akan penghakiman dari lawan jenis.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Efektivitas Diri:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Data menunjukkan sekitar 80% siswa merasa lebih percaya diri saat belajar di lingkungan yang terpisah berdasarkan gender.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Kematangan Emosional dan Kontrol Diri */}
                      <AccordionItem value="emosional" className="border border-pink-200 dark:border-pink-800 rounded-xl mb-3 sm:mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center flex-shrink-0">
                              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                            <span className="text-base sm:text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              2. Kematangan Emosional dan Kontrol Diri
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Kematangan Emosi yang Lebih Tinggi:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Santri di pondok pesantren yang menerapkan pemisahan gender cenderung memiliki tingkat kematangan emosional yang lebih tinggi dibandingkan remaja di sekolah umum karena dituntut untuk mandiri, disiplin, dan hidup sederhana.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Kontrol Impulsif:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Pemisahan ini membantu siswa mengelola dorongan biologis di masa pubertas, mengurangi perilaku berlebihan demi menarik perhatian lawan jenis, dan mengalihkan energi mereka pada pengembangan spiritual serta intelektual.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Rasa Aman:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Lingkungan homogen memberikan rasa aman secara psikologis bagi remaja yang tengah berada dalam fase pencarian identitas (krisis *Identitas versus Keinginan Peran*) dari tekanan penilaian lawan jenis.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Konsentrasi dan Motivasi Belajar */}
                      <AccordionItem value="konsentrasi" className="border border-pink-200 dark:border-pink-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center">
                              <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              3. Konsentrasi dan Motivasi Belajar
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Minim Distraksi:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Ketiadaan lawan jenis di dalam kelas secara signifikan mengurangi distraksi sosial, sehingga fokus dan konsentrasi belajar siswa terjaga lebih optimal.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ✓
                              </div>
                              <p className="font-semibold">Motivasi Berprestasi:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Siswa cenderung lebih termotivasi untuk mencapai prestasi pribadi dan kelompok karena lingkungan belajar yang lebih kompetitif secara sehat di antara sesama gender.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Tantangan dalam Kemampuan Sosial */}
                      <AccordionItem value="sosial" className="border border-pink-200 dark:border-pink-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center">
                              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              4. Tantangan dalam Kemampuan Sosial
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ⚠
                              </div>
                              <p className="font-semibold">Keterampilan Interaksi Lintas Gender:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Ketiadaan kontak sosial langsung dengan lawan jenis dapat menghambat kemampuan sosial siswa.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ⚠
                              </div>
                              <p className="font-semibold">Rasa Canggung di Masa Depan:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Pembatasan interaksi yang terlalu ketat sering kali menyebabkan rasa canggung atau kesulitan saat individu harus menjalin hubungan sosial yang matang atau bekerja sama dengan lawan jenis di lingkungan heterogen.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ⚠
                              </div>
                              <p className="font-semibold">Skor Kemampuan Sosial:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Penelitian menunjukkan siswa dari sekolah heterogen cenderung memiliki skor kemampuan sosial yang lebih tinggi dibandingkan siswa dari sekolah homogen karena mereka memiliki "laboratorium sosial" untuk memahami perspektif gender yang berbeda setiap hari.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Dinamika Perilaku Kontradiktif */}
                      <AccordionItem value="kontradiktif" className="border border-pink-200 dark:border-pink-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center">
                              <Target className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              5. Dinamika Perilaku Kontradiktif
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ⚠
                              </div>
                              <p className="font-semibold">Potensi Agresivitas:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Terdapat temuan bahwa tanpa pembekalan ilmu agama yang mendalam, pemisahan yang terlalu ketat justru dapat memicu peningkatan rasa penasaran dan agresivitas terhadap lawan jenis saat siswa berada di luar lingkungan sekolah.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-pink-600 dark:bg-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                ⚠
                              </div>
                              <p className="font-semibold">Persepsi Kesetaraan Gender:</p>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Secara umum, siswi di sekolah homogen perempuan sering kali memiliki persepsi yang sangat positif terhadap kesetaraan gender karena mereka lebih sensitif terhadap isu diskriminasi dan memiliki keinginan kuat untuk membuktikan kemampuan mereka.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    <div className="mt-6 p-3 sm:p-4 bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 rounded-xl border border-pink-300 dark:border-pink-700">
                      <h4 className="font-bold text-pink-800 dark:text-pink-200 mb-3">
                        Kesimpulan
                      </h4>
                      <p className="text-pink-900 dark:text-pink-100">
                        Secara keseluruhan, sekolah Islam homogen efektif dalam membangun karakter moral, kedisiplinan, dan fokus akademik, namun memerlukan strategi tambahan (seperti kurikulum responsif gender atau ruang interaksi yang terarah) untuk memastikan kemampuan sosial siswa tetap berkembang dengan baik.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>
        )}

        {/* Segregasi Gender Section */}
        {activeSection === 'segregasi' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  DINAMIKA SOSIAL
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Segregasi dan Ketimpangan Gender dalam Struktur Sosial
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Analisis kesenjangan gender dalam dunia kerja dan struktur sosial patriarkal
                </p>
              </motion.div>

              <Card className="border-slate-200 dark:border-slate-800">
                <CardContent className="p-8 space-y-4 sm:space-y-6 text-slate-700 dark:text-slate-300">
                  <p className="text-base sm:text-lg font-semibold mb-4">
                    Berdasarkan sumber-sumber yang Anda berikan, istilah <strong>"segregasi gender"</strong> secara eksplisit tidak didefinisikan secara khusus. Namun, sumber-sumber tersebut banyak membahas konsep yang berkaitan erat dengan pemisahan atau perbedaan perlakuan berdasarkan gender.
                  </p>

                  <div className="space-y-4">
                    <div className="p-3 sm:p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                      <h4 className="font-semibold mb-3 text-slate-800 dark:text-slate-200">Ketimpangan dalam Struktur Sosial dan Kerja</h4>
                      <p>
                        Sumber menyebutkan adanya <strong>kesenjangan gender di dunia kerja</strong>, di mana perempuan mengalami hambatan dalam akses promosi, perbedaan upah, serta stereotip gender yang menggiringkan peran mereka di sektor formal. Hal ini mencerminkan bagaimana pemisahan peran atau posisi (segregasi) di tempat kerja masih terjadi akibat budaya organisasi yang patriarkal.
                      </p>
                    </div>

                    <div className="p-3 sm:p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                      <h4 className="font-semibold mb-3 text-slate-800 dark:text-slate-200">Struktur Sosial Patriarkal</h4>
                      <p>
                        Masyarakat Indonesia digambarkan masih kental dengan <strong>budaya patriarkal</strong>, sebuah struktur sosial yang menempatkan perempuan dan anak pada posisi yang lebih lemah, harus tunduk, dan sering kali dianggap sebagai "pihak yang bersalah" dalam peristiwa kekerasan. Struktur ini menciptakan pemisahan relasi kuasa yang timpang antara laki-laki dan perempuan.
                      </p>
                    </div>

                    <div className="p-3 sm:p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                      <h4 className="font-semibold mb-3 text-slate-800 dark:text-slate-200">Subordinasi Perempuan</h4>
                      <p>
                        Sistem hukum dan norma budaya sering kali menempatkan perempuan sebagai pihak yang bersifat <strong>subordinat</strong> atau berada di posisi bawah. Ketimpangan ini diperparah oleh nilai-nilai agama yang bias gender serta ketimpangan akses terhadap ekonomi dan pendidikan.
                      </p>
                    </div>

                    <div className="p-3 sm:p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                      <h4 className="font-semibold mb-3 text-slate-800 dark:text-slate-200">Bias dalam Sistem Hukum</h4>
                      <p>
                        Meskipun hukum tampak netral secara formal, dalam praktiknya sering kali mengandung <strong>bias patriarkal</strong> yang melenggapi posisi perempuan di bawah laki-laki. Aparat penegak hukum terkadang masih mereproduksi pandangan yang menyudutkan korban perempuan berdasarkan pakaian atau latar belakangnya, alih-alih fokus pada tindak kejahatannya.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-300 dark:border-blue-700">
                    <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-200">Informasi Tambahan di Luar Sumber</h4>
                    <p className="text-blue-900 dark:text-blue-100 mb-3">
                      Sebagai informasi tambahan yang tidak terdapat dalam sumber yang Anda berikan (sehingga perlu Anda verifikasi secara mandiri), <strong>segregasi gender</strong> secara umum didefinisikan sebagai pemisahan manusia berdasarkan jenis kelamin atau gender dalam kehidupan sehari-hari, baik secara fisik, hukum, maupun sosial.
                    </p>
                    <p className="text-blue-900 dark:text-blue-100">
                      Ini bisa berupa:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-blue-900 dark:text-blue-100">
                      <li><strong>Segregasi horizontal:</strong> perbedaan jenis pekerjaan yang dianggap "layak" bagi laki-laki atau perempuan</li>
                      <li><strong>Segregasi vertikal:</strong> perbedaan tingkat jabatan atau kekuasaan di mana laki-laki lebih mendominasi posisi puncak</li>
                    </ul>
                    <p className="mt-3 text-blue-900 dark:text-blue-100 font-semibold">
                      Secara keseluruhan, sumber-sumber tersebut menekankan bahwa ketimpangan relasi kuasa dan bias gender dalam institusi hukum serta masyarakat merupakan bagian dari sistem yang harus dibongkar untuk mencapai keadilan yang sejati.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>
        )}

        {/* Fokus Belajar Section */}
        {activeSection === 'fokus' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  FOKUS BELAJAR
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Dinamika Segregasi Gender dalam Fokus Belajar Siswa
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Analisis tentang dampak interaksi tanpa batas terhadap konsentrasi dan motivasi belajar
                </p>
              </motion.div>

              <Card className="border-cyan-200 dark:border-cyan-800">
                <CardContent className="p-8 space-y-4 sm:space-y-6 text-slate-700 dark:text-slate-300">
                  <p className="text-base sm:text-lg font-semibold mb-6">
                    Pernyataan Anda selaras dengan berbagai temuan dalam sumber-sumber tersebut, yang menjelaskan bahwa ketiadaan batasan interaksi antara siswa dan siswi di sekolah sering kali menjadi faktor utama munculnya <strong>distraksi sosial-romantis</strong> yang mengganggu proses pendidikan.
                  </p>

                  <div className="space-y-6">
                    <div className="p-5 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-300 dark:border-cyan-700">
                      <h4 className="font-semibold mb-4 text-cyan-900 dark:text-cyan-200 flex items-center gap-2">
                        <Search className="w-5 h-5" />
                        1. Dampak Interaksi Tanpa Batas terhadap Fokus Belajar
                      </h4>
                      <div className="space-y-3">
                        <p>
                          Di sekolah heterogen (campuran), <strong>intensitas pertemuan yang tinggi</strong> antara lawan jenis sering kali memicu munculnya hubungan asmara atau <strong>berpacaran</strong>, yang kini dianggap sebagai hal biasa di kalangan pelajar.
                        </p>
                        <p><strong>Pengalihan Energi Kognitif:</strong> Keberadaan lawan jenis dalam satu ruang kelas dianggap sebagai faktor distraksi potensial yang dapat mengalihkan energi kognitif siswa dari aktivitas pembelajaran menuju dinamika interaksi heterososial yang belum matang.</p>
                        <p><strong>Penurunan Konsentrasi:</strong> Siswa yang menjalin hubungan khusus (pacaran) akan sulit fokus karena perhatiannya terbagi untuk memerhatikan pasangannya, terutama saat mereka menghadapi masalah dalam hubungan tersebut yang berujung pada sikap malas-malasan dalam belajar.</p>
                        <p><strong>Tekanan Perfektif:</strong> Remaja pada masa pubertas sangat sensitif untuk terlihat menarik di depan lawan jenis, sehingga sering kali muncul perilaku "jaga image" (*jaim*) yang justru menghambat keberanian mereka untuk bertanya atau bereksperimen karena takut malu jika berbuat salah.</p>
                      </div>
                    </div>

                    <div className="p-5 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-300 dark:border-amber-700">
                      <h4 className="font-semibold mb-4 text-amber-900 dark:text-amber-200 flex items-center gap-2">
                        <Brain className="w-5 h-5" />
                        2. Kondisi Psikologis Remaja di Masa Pubertas
                      </h4>
                      <div className="space-y-3">
                        <p>
                          Sumber-sumber menyebutkan bahwa masa remaja adalah masa <strong>"pancaroba"</strong> yang ditandai dengan ketidakstabilan emosional dan dorongan biologis yang sangat kuat untuk berdekatan dengan lawan jenis.
                        </p>
                        <p><strong>Dorongan Syahwat:</strong> Tanpa batasan yang jelas, interaksi bebas dapat menjadi pemicu munculnya dorongan syahwat yang tidak terkendali, yang secara potensial mengganggu fokus ibadah dan belajar.</p>
                        <p><strong>Kecenderungan Agresif:</strong> Pada kelas campuran, sering ditemukan siswa laki-laki berperilaku jail atau mengganggu siswi perempuan demi menarik perhatian, yang mengakibatkan suasana kelas menjadi tidak kondusif dan siswi merasa terganggu.</p>
                      </div>
                    </div>

                    <div className="p-5 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg border border-emerald-300 dark:border-emerald-700">
                      <h4 className="font-semibold mb-4 text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        3. Kebijakan Pemisahan Gender sebagai Solusi Preventif
                      </h4>
                      <div className="space-y-3">
                        <p>
                          Banyak lembaga pendidikan Islam menerapkan <strong>segregasi gender</strong> (pemisahan kelas) sebagai strategi untuk mengatasi masalah kehilangan fokus ini.
                        </p>
                        <p><strong>Prinsip Sadd ad-Dzar'ah:</strong> Kebijakan ini berlandaskan upaya menutup celah atau pintu yang dapat mengarah pada perbuatan negatif seperti khilwat (berdua-duaan) dan zina.</p>
                        <p><strong>Penciptaan "Ruang Aman":</strong> Pemisahan kelas menciptakan ekosistem yang memungkinkan remaja berkembang tanpa beban ekspektasi seksual dari lawan jenis, sehingga energi psikis mereka dapat dialihkan sepenuhnya pada pengembangan intelektual dan spiritual.</p>
                        <p><strong>Peningkatan Motivasi:</strong> Data menunjukkan bahwa di lingkungan homogen, konsentrasi belajar siswa lebih terjaga dan motivasi belajar meningkat karena mereka merasa lebih bebas untuk mengeksplorasi minat dan bakat tanpa tekanan stereotip gender.</p>
                      </div>
                    </div>

                    <div className="mt-6 p-3 sm:p-4 bg-gradient-to-r from-cyan-100 to-teal-100 dark:from-cyan-900/30 dark:to-teal-900/30 rounded-xl border border-cyan-300 dark:border-cyan-700">
                      <h4 className="font-bold text-cyan-900 dark:text-cyan-200 mb-3">
                        Kesimpulan
                      </h4>
                      <p className="text-cyan-900 dark:text-cyan-100">
                        Secara keseluruhan, sumber-sumber tersebut menekankan bahwa pemisahan gender bukan sekadar aturan fisik, melainkan langkah strategis untuk memitigasi dampak negatif dari ketertarikan lawan jenis yang belum matang, sehingga siswa dapat mencapai potensi akademik dan kematangan moral secara maksimal.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>
        )}

        {/* Ekosistem Pedagogis Section */}
        {activeSection === 'ekosistem' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  STRATEGI PEDAGOGIS
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Ekosistem Strategi Pedagogis dan Optimalisasi Karakter
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Pendekatan pembelajaran yang kondusif bagi perkembangan remaja
                </p>
              </motion.div>

              <div className="space-y-6">
                <Card className="border-violet-200 dark:border-violet-800">
                  <CardContent className="p-6 space-y-4 text-slate-700 dark:text-slate-300">
                    <p className="text-base sm:text-lg font-semibold mb-4">
                      <strong>Strategi pedagogis</strong> merupakan sebuah pendekatan sistematis atau ekosistem pendidikan yang dirancang untuk merespons kebutuhan spesifik peserta didik guna mencapai tujuan pembelajaran tertentu, baik dalam aspek intelektual, moral, maupun sosial.
                    </p>

                    <Accordion type="multiple" className="w-full">
                      {/* Optimisasi Strategi Instruksional Berbasis Gender */}
                      <AccordionItem value="instruksional" className="border border-violet-200 dark:border-violet-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              1. Optimisasi Strategi Instruksional Berbasis Gender
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <p className="mb-3 font-semibold">
                            Strategi ini melibatkan penyesuaian metode mengajar yang lebih responsif terhadap karakteristik dan gaya belajar spesifik laki-laki dan perempuan.
                          </p>
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Diferensiasi Metode:</strong> Guru cenderung memodifikasi cara mengajar berdasarkan perbedaan stereotikal; misalnya, memberikan tugas yang cepat, berbasis permainan, atau aktivitas fisik untuk siswa laki-laki, sementara siswa perempuan diberikan tugas yang membutuhkan proses lebih lama dan ketelitian.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Suasana Belajar:</strong> Lingkungan homogen memungkinkan guru menggunakan pendekatan yang lebih tegas dan kompetitif untuk kelas putra, serta suasana yang lebih tenang dan kooperatif untuk kelas putri.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Implementasi Kurikulum Tersembunyi */}
                      <AccordionItem value="kurikulum" className="border border-violet-200 dark:border-violet-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                              <Book className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              2. Implementasi Kurikulum Tersembunyi (Hidden Curriculum)
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <p className="mb-3 font-semibold">
                            Strategi pedagogis tidak hanya terbatas pada pembatasan ruang fisik, tetapi juga melalui integrasi nilai-nilai dalam aktivitas sehari-hari.
                          </p>
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Pendidikan Karakter dan Akhlak:</strong> Mengintegrasikan adab pergaulan, nilai kesucian diri (*Hifzud Furud*), dan tanggung jawab sosial dalam mata pelajaran seperti Pendidikan Agama Islam (PAI).</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Program Kegiatan:</strong> Pelaksanaan kegiatan seperti Keputrian (fokus pada kesehatan reproduksi dan adab wanita) serta Mabit (Malam Bina Iman dan Taqwa) sebagai sarana penguatan spiritual yang terpisah.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Pendekatan Pembelajaran yang Interaktif */}
                      <AccordionItem value="interaktif" className="border border-violet-200 dark:border-violet-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              3. Pendekatan Pembelajaran yang Interaktif dan Kontekstual
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <p className="mb-3 font-semibold">
                            Strategi ini menekankan bahwa pembelajaran yang hanya bersifat kognitif dinilai kurang efektif dalam membentuk perilaku.
                          </p>
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Metode Partisipatif:</strong> Penggunaan metode diskusi, studi kasus, simulasi, permainan peran (*role play*), dan bercerita untuk meningkatkan empati, komunikasi, dan kontrol diri siswa.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Problem-Based Learning:</strong> Menggunakan skenario masalah nyata, seperti simulasi menghadapi ancaman kekerasan seksual, untuk melatih kemampuan berpikir kritis dan pemecahan masalah siswa sejak dini.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Peran Guru sebagai Fasilitator */}
                      <AccordionItem value="guru" className="border border-violet-200 dark:border-violet-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              4. Peran Guru sebagai Fasilitator dan Model Peran
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Guru sebagai Teladan:</strong> Pendidik harus memposisikan diri sebagai uswatun hasan (teladan yang baik) melalui pembiasaan perilaku positif seperti tutur kata sopan, kedisiplinan, dan pelaksanaan ibadah bersama.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Fasilitator Inklusif:</strong> Guru berperan menciptakan pengalaman belajar yang seimbang dan inklusif, serta mampu mengediasi konflik sosial di kelas.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Pendekatan Holistik */}
                      <AccordionItem value="holistik" className="border border-violet-200 dark:border-violet-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                              <Target className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              5. Pendekatan Holistik dalam Kegiatan Sekolah
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <p className="mb-3 font-semibold">
                            Strategi ini menginternalisasi nilai (seperti kesetaraan gender atau moderasi beragama) melalui tiga jalur utama:
                          </p>
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Intrakurikuler:</strong> Pengintegrasian pengetahuan konseptual langsung ke dalam materi pelajaran di kelas.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Kokurikuler:</strong> Pembelajaran berbasis pengalaman di luar kelas, seperti tugas kelompok, bakti sosial, atau kunjungan lapangan (*field study*).</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-violet-50 dark:bg-violet-900/30 rounded-lg">
                              <p><strong>Ekstrakurikuler:</strong> Memberikan ruang bagi penerapan nyata prinsip-prinsip karakter, kepemimpinan, dan kemandirian siswa.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <div className="mt-6 p-3 sm:p-4 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-xl border border-violet-300 dark:border-violet-700">
                  <h4 className="font-bold text-violet-900 dark:text-violet-200 mb-3">
                    Kesimpulan Ekosistem Pedagogis
                  </h4>
                  <p className="text-violet-900 dark:text-violet-100">
                    Secara keseluruhan, strategi pedagogis yang efektif harus mampu menyeimbangkan antara penjagaan moralitas dengan pengembangan kompetensi sosial agar siswa tidak hanya unggul secara akademik tetapi juga matang secara psikologis dan mampu beradaptasi di masyarakat luas.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Filosofi & Manfaat Section */}
        {activeSection === 'filosofi' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  FILOSOFI & MANFAAT
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Filosofi dan Manfaat Pendidikan Homogen di Sekolah Islam
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Landasan teologis, optimisasi perkembangan, dan relevansi sosiokultural
                </p>
              </motion.div>

              <div className="space-y-6">
                <Card className="border-emerald-200 dark:border-emerald-800">
                  <CardContent className="p-6 space-y-4 text-slate-700 dark:text-slate-300">
                    <p className="text-base sm:text-lg font-semibold mb-4">
                      Sekolah Islam menerapkan pemisahan antara siswa dan siswi (pendidikan homogen) berdasarkan beberapa landasan mendalam yang mencakup aspek teologis, pedagogis, dan psikologis:
                    </p>

                    <Accordion type="multiple" className="w-full">
                      {/* Landasan Teologis dan Pembinaan Akhlak */}
                      <AccordionItem value="teologis" className="border border-emerald-200 dark:border-emerald-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              1. Landasan Teologis dan Pembinaan Akhlak
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Menghindari Perbuatan Mendekati Zina:</strong> Secara filosofis, kebijakan ini berlandaskan pada prinsip kehati-hatian untuk menjaga kehormatan diri dan menjauhi perbuatan yang dapat mendekati zina, sebagaimana ditegaskan dalam Al-Qur'an Surah Al-Isra ayat 32.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Mencegah *Khalwat*:</strong> Pemisahan ini dipandang sebagai langkah strategis untuk mencegah praktik khilwat (berdua-duaan) antara lawan jenis, terutama karena remaja di masa pubertas memiliki dorongan biologis yang kuat untuk berdekatan dengan lawan jenis.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Pembentukan *Adab Pergaulan*:</strong> Siswa diajarkan untuk memahami batasan syariat, seperti tidak bersentuhan fisik atau saling memandang secara berlebihan yang dapat menimbulkan syahwat.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Efektivitas Pembinaan Karakter:</strong> Lingkungan homogen dianggap lebih kondusif bagi guru untuk menerapkan strategi pembelajaran yang terfokus pada karakter dan moral tanpa adanya distraksi interaksi lawan jenis.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Optimisasi Perkembangan Akademik */}
                      <AccordionItem value="akademik" className="border border-emerald-200 dark:border-emerald-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              2. Optimisasi Perkembangan Akademik
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Meminimalisir Distraksi Sosial:</strong> Ketiadaan lawan jenis di kelas mengurangi dorongan siswa untuk berperilaku berlebihan demi menarik perhatian, sehingga energi mereka dapat dialihkan sepenuhnya pada pengembangan intelektual dan spiritual.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Metode Pengajaran yang Spesifik:</strong> Lingkungan yang homogen memungkinkan guru menyesuaikan metode instruksional yang lebih responsif dan spesifik terhadap karakteristik serta gaya belajar gender tertentu, yang terbukti meningkatkan partisipasi dan motivasi belajar.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Meningkatkan Prestasi:</strong> Data menunjukkan peningkatan signifikan pada nilai rata-rata siswa di sekolah homogen, terutama pada mata pelajaran seperti Matematika dan Sains, karena suasana belajar yang lebih terfokus.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Aspek Psikologis dan Pemberdayaan */}
                      <AccordionItem value="psikologis" className="border border-emerald-200 dark:border-emerald-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                              <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              3. Aspek Psikologis dan Pemberdayaan
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Peningkatan Kepercayaan Diri:</strong> Sekitar 80% siswa merasa lebih percaya diri belajar di lingkungan homogen. Siswa, khususnya siswi, merasa lebih bebas untuk bereksplorasi dan berpendapat tanpa adanya tekanan sosial atau hambatan dari stereotip gender yang sering muncul di kelas campuran.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Ruang Aman Identitas:</strong> Dalam fase pencarian identitas (krisis *Identitas versus Keinginan Peran*), lingkungan homogen memberikan rasa aman secara psikologis dari tekanan penilaian lawan jenis.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Kematangan Emosional:</strong> Remaja di lingkungan pesantren yang terpisah cenderung memiliki tingkat kematangan emosional yang lebih tinggi karena dituntut untuk mandiri, disiplin, dan mampu mengontrol dorongan impulsif tanpa pengawasan lawan jenis secara terus-menerus.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Relevansi Sosiokultural */}
                      <AccordionItem value="sosiokultural" className="border border-emerald-200 dark:border-emerald-800 rounded-xl mb-4">
                        <AccordionTrigger className="px-4 sm:px-6 py-3 sm:py-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-xl">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-slate-800 dark:text-white">
                              4. Relevansi Sosiokultural
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                          <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Sesuai Nilai Masyarakat Muslim:</strong> Bagi mayoritas masyarakat Muslim di Indonesia, pembatasan hubungan dekat antara laki-laki dan perempuan tanpa ikatan pernikahan adalah norma yang mengakar, sehingga struktur sekolah terpisah dianggap sebagai benteng pertahanan moral di tengah arus modernisasi.</p>
                            </div>
                            <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                              <p><strong>Dukungan Orang Tua:</strong> Kebijakan ini mendapat dukungan kuat dari orang tua yang merasa perkembangan pergaulan anak-anak mereka lebih terjamin dan aman selama berada di lingkungan sekolah.</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <div className="mt-6 p-3 sm:p-4 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-xl border border-emerald-300 dark:border-emerald-700">
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-200 mb-3">
                    Kesimpulan Filosofi & Manfaat
                  </h4>
                  <p className="text-emerald-900 dark:text-emerald-100">
                    Meskipun efektif dalam menjaga moralitas dan prestasi akademik, sumber juga mencatat bahwa sekolah homogen perlu tetap menyediakan ruang interaksi lintas gender yang terarah agar kemampuan sosial siswa tetap berkembang dengan baik sebagai persiapan menghadapi realitas masyarakat yang heterogen di masa depan.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Glosarium Section */}
        {activeSection === 'glosarium' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  REFERENSI
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Glosarium Istilah Kunci
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Definisi istilah-istilah penting dalam penelitian pendidikan
                </p>
              </motion.div>

              <Card className="border-indigo-200 dark:border-indigo-800">
                <CardContent className="p-8 space-y-8 text-slate-700 dark:text-slate-300">
                  <p className="text-lg mb-6">
                    Glosarium ini bertujuan untuk mendefinisikan istilah-istilah kunci yang ditemukan dalam penelitian "PENGARUH PEMISAHAN KELAS PESERTA DIDIK LAKI-LAKI DAN PEREMPUAN TERHADAP MOTIVASI BELAJAR SISWA KELAS X PADA MATA PELAJARAN AKIDAH AKHLAK DI MA SUNAN PANDANARAN YOGYAKARTA".
                  </p>
                  <p className="mb-6 text-slate-600 dark:text-slate-400">
                    Pemahaman terhadap konsep-konsep dasar ini akan membantu pembaca, terutama yang baru mengenal topik ini, untuk memahami metodologi dan temuan penelitian dengan lebih baik.
                  </p>

                  <Separator className="my-8" />

                  <div className="space-y-8">
                    {/* Kelas Integrasi / Pemisahan Kelas */}
                    <div className="p-6 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-200 dark:border-indigo-800">
                      <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                        <Book className="w-6 h-6" />
                        Kelas Integrasi (berdasarkan Jenis Kelamin) / Pemisahan Kelas
                      </h3>
                      <div className="space-y-3 text-slate-700 dark:text-slate-300">
                        <p>
                          Meskipun istilah 'integrasi' umumnya berarti penggabungan, dalam konteks penelitian ini, istilah tersebut merujuk pada model kelas yang terpisah atau homogen berdasarkan jenis kelamin. Model pengelompokan ini diterapkan sebagai solusi atas permasalahan yang teridentifikasi dalam kelas campuran.
                        </p>
                        <p>
                          Sebagai contoh, siswa yang sulit fokus pada pembelajaran---terutama yang memiliki hubungan khusus (pacaran)---dan kurangnya rasa percaya diri untuk bertanya atau menjawab di depan kelas karena takut salah dan merasa malu.
                        </p>
                        <p>
                          Dengan demikian, pemisahan kelas ini bertujuan agar siswa lebih fokus selama proses pembelajaran dan untuk menjaga pergaulan antara siswa laki-laki dan perempuan sesuai dengan nilai belajar institusi.
                        </p>
                      </div>
                    </div>

                    {/* Motivasi Belajar */}
                    <div className="p-6 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-200 dark:border-indigo-800">
                      <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                        <Lightbulb className="w-6 h-6" />
                        Motivasi Belajar
                      </h3>
                      <div className="space-y-3 text-slate-700 dark:text-slate-300">
                        <p>
                          Dalam konteks penelitian ini, motivasi belajar diartikan sebagai keseluruhan daya penggerak atau dorongan psikologis dari dalam diri siswa yang menimbulkan kegiatan belajar. Dorongan ini bertujuan untuk memastikan siswa dapat melaksanakan kegiatan belajar secara optimal sehingga tujuan pembelajaran dapat tercapai secara maksimal.
                        </p>
                        <div className="mt-4 p-3 sm:p-4 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                          <p className="font-semibold text-indigo-900 dark:text-indigo-200 mb-2">Jenis Motivasi:</p>
                          <div className="space-y-3 mt-3">
                            <p><strong>Motivasi Intrinsik:</strong> Dorongan untuk belajar yang bersumber dari dalam diri siswa itu sendiri, seperti rasa senang terhadap suatu materi pelajaran atau kesadaran akan pentingnya materi tersebut untuk masa depannya.</p>
                            <p><strong>Motivasi Ekstrinsik:</strong> Dorongan untuk belajar yang berasal dari faktor-faktor di luar diri siswa. Contohnya meliputi pujian dari guru, hadiah, peraturan sekolah yang harus dipatuhi, atau teladan dari orang tua.</p>
                          </div>
                        </div>
                        <p className="mt-4">
                          Dalam perspektif kognitif yang diacu oleh penelitian ini, motivasi yang lebih signifikan bagi siswa adalah motivasi intrinsik karena dianggap lebih murni dan langgeng serta tidak bergantung pada dorongan atau pengaruh orang lain.
                        </p>
                      </div>
                    </div>

                    {/* Penelitian Kuantitatif */}
                    <div className="p-6 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-200 dark:border-indigo-800">
                      <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                        <Target className="w-6 h-6" />
                        Penelitian Kuantitatif
                      </h3>
                      <div className="space-y-3 text-slate-700 dark:text-slate-300">
                        <p className="mb-3">
                          Penelitian kuantitatif adalah pendekatan metodologis yang dalam prosesnya menggunakan data berbentuk angka (numerik) dan dianalisis menggunakan metode statistik untuk mengukur hubungan antar variabel secara objektif.
                        </p>
                        <p>
                          Sebagai contoh konkret, penelitian ini menerapkan metode kuantitatif melalui langkah-langkah berikut:
                        </p>
                        <div className="space-y-2 mt-4">
                          <div className="flex gap-3 p-3 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                              1
                            </div>
                            <p><strong>Pengambilan Sampel:</strong> Memilih 200 siswa sebagai sampel dari total populasi sebanyak 370 siswa.</p>
                          </div>
                          <div className="flex gap-3 p-3 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                              2
                            </div>
                            <p><strong>Pengumpulan Data:</strong> Menggunakan instrumen berupa angket untuk mengumpulkan data dari sampel yang telah dipilih.</p>
                          </div>
                          <div className="flex gap-3 p-3 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                              3
                            </div>
                            <p><strong>Analisis Data:</strong> Menganalisis data numerik yang terkumpul menggunakan uji statistik, seperti analisis korelasi dan uji regresi, untuk mengetahui ada atau tidaknya pengaruh antar variabel yang diteliti.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Reliabilitas */}
                    <div className="p-6 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-200 dark:border-indigo-800">
                      <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                        <Award className="w-6 h-6" />
                        Reliabilitas
                      </h3>
                      <div className="space-y-3 text-slate-700 dark:text-slate-300">
                        <p className="mb-3">
                          Dalam metodologi penelitian, uji reliabilitas berfungsi untuk memverifikasi konsistensi dan keandalan sebuah instrumen pengukuran, seperti angket. Tujuannya adalah untuk memastikan bahwa data yang dihasilkan oleh instrumen tersebut dapat dipercaya dan akan konsisten jika pengukuran dilakukan berulang kali dalam kondisi yang sama.
                        </p>
                        <p>
                          Sebagai contoh praktis dalam penelitian ini, analisis reliabilitas menghasilkan koefisien sebagai berikut:
                        </p>
                        <div className="space-y-2 mt-4">
                          <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                            <p>• Instrumen untuk variabel pengelompokan kelas integrasi berdasarkan jenis kelamin memiliki koefisien reliabilitas <strong>0.715</strong>.</p>
                          </div>
                          <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded-lg">
                            <p>• Instrumen untuk variabel motivasi belajar siswa memiliki koefisien reliabilitas <strong>0.654</strong>.</p>
                          </div>
                        </div>
                        <p className="mt-4">
                          Menurut standar analisis statistik untuk penelitian sosial, kedua koefisien ini menunjukkan bahwa angket yang digunakan memiliki tingkat keandalan yang dapat diterima, sehingga datanya dianggap konsisten dan dapat dipercaya.
                        </p>
                        <div className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-lg">
                          <p className="font-semibold text-indigo-900 dark:text-indigo-100">
                            Pemahaman terhadap istilah-istilah kunci ini merupakan fondasi yang esensial untuk menginterpretasikan metodologi dan temuan penelitian secara akurat.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>
        )}

        {/* Referensi Section */}
        {activeSection === 'referensi' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-8 sm:mb-12"
              >
                <Badge className="mb-3 sm:mb-4 bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300 text-xs sm:text-sm px-3 sm:px-6 py-1 sm:py-2">
                  DAFTAR PUSTAKA
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
                  Referensi & Daftar Pustaka
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                  Sumber-sumber yang digunakan dalam penelitian ini
                </p>
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                <Card className="border-cyan-200 dark:border-cyan-800">
                  <CardContent className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <p className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                      Berikut adalah daftar pustaka yang digunakan sebagai referensi dalam karya tulis ilmiah ini:
                    </p>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Ali, M., & Asrori, M. (2012). <em>Psikologi remaja: Perkembangan peserta didik</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Jakarta: Bumi Aksara.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Desmita. (2017). <em>Psikologi perkembangan peserta didik</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Bandung: Remaja Rosdakarya.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Hurlock, E. B. (2011). <em>Psikologi perkembangan: Suatu pendekatan sepanjang rentang kehidupan</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Jakarta: Erlangga.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Santrock, J. W. (2013). <em>Adolescence</em> (15th ed.).</h4>
                        <p className="text-slate-700 dark:text-slate-300">New York: McGraw-Hill Education.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Sarwono, S. W. (2016). <em>Psikologi remaja</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Jakarta: RajaGrafindo Persada.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Sukmadinata, N. (2015). <em>Landasan psikologi proses pendidikan</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Bandung: Remaja Rosdakarya.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Fauzi, A. (2018). Pendidikan Islam dan pembentukan karakter remaja. <em>Jurnal Pendidikan Islam</em>, 7(2), 123--135.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Hidayati, N. (2016). Perkembangan psikologis remaja dalam perspektif Islam. <em>Jurnal Psikologi Islami</em>, 2(1), 45--56.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Rahman, A., & Putri, D. A. (2020). Sistem pendidikan single sex dan pengaruhnya terhadap perkembangan sosial siswa. <em>Jurnal Pendidikan dan Kebudayaan</em>, 25(3), 310--322.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Al-Ghazali. (2014). <em>Ihya Ulumuddin</em> (Terjemahan).</h4>
                        <p className="text-slate-700 dark:text-slate-300">Jakarta: Republika Penerbit.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Daradjat, Z. (2011). <em>Ilmu pendidikan Islam</em>.</h4>
                        <p className="text-slate-700 dark:text-slate-300">Jakarta: Bumi Aksara.</p>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Abidin, Z., & Rohmatullah, A. (2023). Manajemen Kelas Berbasis Pemisahan Siswa dan siswi dan Relasinya dengan Prestasi Siswa (Studi Kasus di MTs Darullughah Wadda'wah). <em>Al-Idaroh: Jurnal Studi Manajemen Pendidikan Islam</em>.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Afifah, A. N., Nurmaidah, A. S., Fajriani, Azhar, M., & Hajam. (2024). Internalisasi Kesadaran Siswa dan siswi dalam Pendidikan Agama Islam: Pendekatan Holistik untuk Pengembangan Karakter. <em>IJAR: Indonesian Journal of Action Research</em>, 3(1).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Ananda, T., Rifa'i, M., & Zunidar. (2022). Pengaruh Pengelolaan Kelas Belajar Homogen Terhadap Motivasi Belajar Peserta Didik di SMP Islam Terpadu Ad-Durrah Kecamatan Medan Marelan Kota Medan. <em>Jurnal Fadillah</em>, 2(4).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Anjani, N. K., & Tantiani, F. F. (2021). Perbedaan Kematangan Emosi Remaja yang Tinggal dengan Orang Tua dan Remaja yang Tinggal di Pondok Pesantren. <em>Jurnal Flourishing</em>, 1(6).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Azizah, I., Dewi, P. A., & Helty, A. (2023). Implementasi Pemisahan Kelas (Segregasi Siswa dan siswi) Peserta Didik dan Implikasinya Terhadap Motivasi Belajar di MTS N 4 Pasaman Barat. <em>Socius: Jurnal Penelitian Ilmu-Ilmu Sosial</em>, 1(5).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Azizah, I., Trisno, B., Mustafa, & Ariza, H. (2025). Pengaruh Implementasi Segregasi Siswa dan siswi Terhadap Motivasi Belajar Peserta Didik MTs N 4 Pasaman Barat. <em>IQRO: Journal of Islamic Education</em>, 8(1).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Febriani, S. (2025). Transformasi Perilaku Sosial dan Keagamaan Alumni Pesantren pada Mahasiswa Pendidikan Agama Islam Fakultas Tarbiyah dan Ilmu Keguruan Universitas Islam Negeri Kiai Haji Achmad Siddiq Jember. <em>Skripsi</em>, Universitas Islam Negeri Kiai Haji Achmad Siddiq Jember.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Hanapi, A., Moonti, R. M., & Ahmad, I. (2025). Kekerasan Berbasis Siswa dan siswi terhadap Anak dan Perempuan: Antara Stigma Sosial dan Ketimpangan Perlindungan Hukum. <em>Aliansi</em>, 2(4).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Hanapi, J., Amaluddin, A., Jusrianti, J., Sutriana, S., & Hasnita, H. (2025). Pengembangan Keterampilan Sosial Siswa melalui Pembelajaran Pendidikan Agama Islam di Sekolah Menengah. <em>SEDUJ: Sulawesi Tenggara Educational Journal</em>, 5(1).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Hanifah, F. N. (2018). Penerapan Pemisahan Kelas antara Siswa Putra dan Putri dalam Upaya Pembinaan Akhlak di MTs Surya Buana Malang. <em>Skripsi</em>, Institut Agama Islam Negeri (IAIN) Kediri.</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Herlina, L., Hadisaputra, P., & Al Idrus, S. A. J. (2025). Strengthening Sex Education to Prevent Sexual Violence in Islamic Boarding Schools: Lessons from Ummi on Lombok Island, Indonesia. <em>International Journal of Learning, Teaching and Educational Research</em>, 24(5).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Izzani, T. A., Octaria, S., & Linda. (2024). Perkembangan Masa Remaja. <em>JISPENDIORA: Jurnal Ilmu Sosial, Pendidikan dan Humaniora</em>, 3(2).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Johan, B., Alkhansa, E., Ramadhani, R. F., Latifah, T., Syadad, & Nur, A. (2025). Perbedaan Kematangan Emosional Siswa SMA dengan Santri Pondok Pesantren. <em>Jurnal Mahasiswa BK An-Nur: Berbeda, Bermakna, Mulia</em>, 11(3).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <h4 className="text-sm sm:text-base font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Kim, S. K., & Kim, Y. C. (2024). Single-Sex vs. Coeducational Schooling: An Empirical Study on the Mental Health Outcomes of Middle School Students. <em>Applied Economics</em>, 56(14).</h4>
                      </div>

                      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Lubis, D., Syafiq, M., Hasibuan, R. L., & Sari, H. P. (2025). Peran Komunikasi Guru dan Dukungan Keluarga dalam Pengembangan Keterampilan Sosial Siswa Sekolah Berbasis Pemisahan Jenis Kelamin. <em>JEES: Journal of Educational Studies</em>, 13(2).</h4>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>
        )}
        {/* Download Center Section */}
        {activeSection === 'download' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mb-12"
              >
                <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 text-sm px-6 py-2">
                  DOWNLOAD CENTER
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Unduh Dokumen & Referensi
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Akses file asli KTI, jurnal pendukung, dan materi visual penelitian
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Main KTI Document */}
                <Card className="col-span-1 md:col-span-2 lg:col-span-3 border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10">
                  <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="border-emerald-500 text-emerald-600 dark:text-emerald-400">
                          DOKUMEN UTAMA
                        </Badge>
                        <span className="text-xs text-slate-500">DOCX • 112 KB</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        Draft Lengkap KTI Kelompok 8
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-4 sm:mb-0">
                        "Dampak Pemisahan Siswa dan Siswi terhadap Perkembangan Psikologis Remaja di Sekolah Islam Baru"
                      </p>
                    </div>
                    <a
                      href="/uploads/Dampak_Pemisahan_Siswa_dan_Siswi_terhadap_Perkemba.docx"
                      download
                      className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                    >
                      <Download className="w-5 h-5" />
                      Unduh File
                    </a>
                  </CardContent>
                </Card>

                {/* Pedoman Document */}
                <Card className="hover:shadow-lg transition-all hover:border-blue-400 dark:hover:border-blue-600 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Book className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      Modul Pedoman KI & KTI
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                      Panduan lengkap penyusunan Karya Ilmiah dan Karya Tulis Ilmiah.
                    </p>
                    <a
                      href="/uploads/MODUL_PEDOMAN_KI_DAN_KTI.docx"
                      download
                      className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                    >
                      Download PDF <Download className="w-4 h-4 ml-1" />
                    </a>
                  </CardContent>
                </Card>

                {/* Jurnal Pendukung 1 */}
                <Card className="hover:shadow-lg transition-all hover:border-purple-400 dark:hover:border-purple-600 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      Gender Separation Motivation
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                      Jurnal internasional tentang pengaruh pemisahan gender terhadap motivasi.
                    </p>
                    <a
                      href="/uploads/Gender_Separation_and_Student_Motivation.pdf"
                      download
                      className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
                    >
                      Download PDF <Download className="w-4 h-4 ml-1" />
                    </a>
                  </CardContent>
                </Card>

                {/* Jurnal Pendukung 2 */}
                <Card className="hover:shadow-lg transition-all hover:border-orange-400 dark:hover:border-orange-600 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      Dinamika Psikologis
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                      Analisis mendalam mengenai aspek psikologis pendidikan homogen.
                    </p>
                    <a
                      href="/uploads/Dinamika_Psikologis_Pendidikan_Homogen_di_Sekolah_.docx"
                      download
                      className="inline-flex items-center text-sm font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300"
                    >
                      Download DOCX <Download className="w-4 h-4 ml-1" />
                    </a>
                  </CardContent>
                </Card>

                {/* Data & Statistik */}
                <Card className="hover:shadow-lg transition-all hover:border-pink-400 dark:hover:border-pink-600 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      Data Pengaruh Motivasi
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                      Data statistik pengaruh pemisahan kelas terhadap motivasi belajar.
                    </p>
                    <a
                      href="/uploads/Pengaruh_Pemisahan_Kelas_Berbasis_Gender_terhadap_.xlsx"
                      download
                      className="inline-flex items-center text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300"
                    >
                      Download XLSX <Download className="w-4 h-4 ml-1" />
                    </a>
                  </CardContent>
                </Card>

                {/* More Files Placeholder */}
                <Card className="border-dashed border-2 border-slate-200 dark:border-slate-700 bg-transparent flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer" onClick={() => window.open('/uploads', '_blank')}>
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
                      <Library className="w-5 h-5 text-slate-400" />
                    </div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Lihat Semua 20+ File
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      di Direktori Publik
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Diagrams Section */}
              <div className="mt-16">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                  <ImageIcon className="w-6 h-6 text-cyan-500" />
                  Galeri Visual
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md group">
                    <div className="relative aspect-video bg-slate-100">
                      <Image
                        src="/images/screenshot-1.png"
                        alt="Screenshot Data"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900">
                      <p className="font-medium text-slate-800 dark:text-slate-200">Cuplikan Data Penelitian</p>
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md group">
                    <div className="relative aspect-video bg-slate-100">
                      <Image
                        src="/images/diagram-unnamed.png"
                        alt="Diagram Tambahan"
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900">
                      <p className="font-medium text-slate-800 dark:text-slate-200">Diagram Ilustrasi Konsep</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 dark:bg-slate-950 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-semibold mb-2 flex items-center gap-2">
                <School className="w-5 h-5" />
                KTI Pendidikan Homogen
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Kelompok 8 • SMAIT Fithrah Insani Bandung • 2026
              </p>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4">Tim Penulis</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li>1. Cok Arbagus Anargya (XIA)</li>
                <li>2. Nevan Prataya Ramadhana (XIC)</li>
                <li>3. Aqilladio Arriziqa Andra Ghifara (XIA)</li>
                <li>4. Muyassaril Husni Al-Asrory (XIC)</li>
                <li>5. Salim Zulfi Al-Baihaqi (XIB)</li>
                <li>6. Muhammad Syarif Attabi (XIB)</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-base sm:text-lg font-semibold mb-4">Pembimbing</h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Kepala SMA IT Fithrah Insani Guru Pembimbing
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                Khaerul Anwar, S.Pd • Hikmat Apria Rosmiadi, S.Pd
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mb-4">Penguji I Penguji II</p>
            </div>
          </div>
          <Separator className="my-8 bg-slate-800" />
          <div className="text-center text-xs sm:text-sm text-slate-400">
            <p>© 2026 Kelompok 8 SMAIT Fithrah Insani. Karya Tulis Ilmiah.</p>
            <p className="mt-2">Dibuat dengan sepenuh hati untuk keperluasan pendidikan Islam.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
