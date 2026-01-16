"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowDown, FiCalendar } from "react-icons/fi";
import { Variants } from "framer-motion";

const Hero = () => {
  // Animation variants
  const containerVariants : Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants : Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const letterContainerVariants : Variants = {
    initial: { y: 0 },
    hover: {
      y: -5,
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const letterVariants : Variants = {
    initial: { y: 0 },
    hover: {
      y: -5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  };

  const subtitleVariants : Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.8,
      },
    },
  };

  const buttonVariants : Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 1.0,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 0px 15px rgba(113, 221, 174, 0.4)",
      transition: {
        duration: 0.2,
      },
    },
    tap: { scale: 0.95 },
  };

  // Helper to split text for hover animation
  const AnimatedText = ({ text, className = "" }: { text: string; className?: string }) => (
    <motion.span
      className={`inline-block whitespace-pre ${className}`}
      variants={letterContainerVariants}
      initial="initial"
      whileHover="hover"
    >
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={letterVariants} className="inline-block">
          {char}
        </motion.span>
      ))}
    </motion.span>
  );

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#1C1C1C] text-white overflow-hidden px-4 py-20">
      
      {/* Top Pill */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative flex items-center justify-center gap-3 bg-white rounded-full py-3 px-6 sm:px-8 mb-12 sm:mb-16 shadow-[0_18px_48px_rgba(0,0,0,0.32),0_0_20px_rgba(113,221,174,0.4),0_0_40px_rgba(113,221,174,0.2)] overflow-hidden max-w-[90vw]"
      >
        <div className="w-8 h-8 sm:w-10 sm:h-10 relative shrink-0">
            <Image
              src="/assets/2_Logo_Bulle.png"
              alt="Logo"
              fill
              className="object-contain"
            />
        </div>
        <span className="text-[#1C1C1C] text-sm sm:text-lg lg:text-2xl font-extrabold uppercase text-center">
          CRÉER UN SITE WEB <span className="underline decoration-2 underline-offset-4">VRAIMENT</span> UNIQUE
        </span>
        {/* Soft green glow is handled by the shadow prop, but we can enhance if needed. 
            The mockup shows a very strong outer glow/ring which matches the shadow spec provided. */}
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center leading-tight mb-8 max-w-5xl"
      >
        <motion.div variants={itemVariants} className="block">
          Votre <AnimatedText text="site" className="text-[#71ddae]" /> doit <AnimatedText text="donner envie" className="text-[#71ddae]" /> de
        </motion.div>
        <motion.div variants={itemVariants} className="block mt-2">
          <AnimatedText text="rester" className="text-[#71ddae]" />, pas de{" "}
          <span className="line-through decoration-[#1C1C1C] decoration-4">
             <AnimatedText text="revenir" className="text-[#71ddae]" /> en <AnimatedText text="arrière" className="text-[#71ddae]" />
          </span>
          <span className="text-white">.</span>
        </motion.div>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={subtitleVariants}
        initial="hidden"
        animate="visible"
        className="text-gray-300 text-sm sm:text-base md:text-lg text-center max-w-lg sm:max-w-2xl mb-12 font-medium"
      >
        Design moderne, SEO solide, Suivi complet :<br className="hidden sm:block" />
        on construit un site qui retient vos visiteurs et vous apporte des résultats.
      </motion.p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center gap-6 relative">
        {/* Primary Button */}
        <motion.button
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          whileTap="tap"
          className="px-8 py-4 rounded-md bg-gradient-to-r from-[#71ddae] to-[#2A9D7A] text-[#1C1C1C] text-lg sm:text-xl font-extrabold flex items-center gap-2"
        >
             <FiCalendar className="text-xl" />
             Prendre RDV
        </motion.button>

        {/* Secondary Button */}
        <motion.button
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          whileTap="tap"
          className="px-8 py-4 rounded-md border-2 border-[#71ddae]/30 text-[#71ddae] text-base sm:text-lg font-extrabold flex items-center gap-2 hover:bg-[#71ddae]/10 transition-colors"
        >
          Découvrir nos projets
          <FiArrowDown className="text-xl" />
        </motion.button>
        
        {/* Decorative Arrow/Text Image */}
        {/* "Un p'tit click ?" image near CTAs (desktop only) */}
        <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="hidden lg:block absolute -left-12 top-12 w-32 h-auto"
        >
            <Image 
                src="/assets/3_Un_Ptit_Click.png"
                alt="Un p'tit click ?"
                width={150}
                height={80}
                className="object-contain opacity-80" // Slight opacity to match 'handwritten' feel often used
            />
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;