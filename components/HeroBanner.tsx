"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { WhatsAppButton } from "./WhatsAppButton";

interface BannerSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  backgroundColor: string;
}

interface HeroBannerProps {
  className?: string;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ className = "" }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: BannerSlide[] = [
    {
      id: 1,
      image: "/hero1.jpg",
      title: "Nova Coleção",
      subtitle: "Primavera/Verão 2024",
      description:
        "Descubra as últimas tendências em moda feminina. Peças únicas para mulheres que querem se destacar.",
      // buttonText: "Ver Coleção",
      // buttonLink: "/",
      backgroundColor: "bg-gradient-to-r from-pink-400 to-purple-500",
    },
    {
      id: 2,
      image: "/hero2.jpg",
      title: "Vestidos Exclusivos",
      subtitle: "Para todas as ocasiões",
      description:
        "Do casual ao formal, encontre o vestido perfeito para cada momento especial da sua vida.",
      // buttonText: "Ver Vestidos",
      // buttonLink: "/",
      backgroundColor: "bg-gradient-to-r from-blue-400 to-indigo-500",
    },
    {
      id: 3,
      image: "/hero3.jpg",
      title: "Promoção Especial",
      subtitle: "Até 50% OFF",
      description:
        "Aproveite nossa mega promoção! Peças selecionadas com descontos imperdíveis.",
      // buttonText: "Ver Ofertas",
      // buttonLink: "/",
      backgroundColor: "bg-gradient-to-r from-red-400 to-pink-500",
    },
  ];

  // Auto slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className={`relative overflow-hidden ${className}`}>
      <div className="relative h-[600px] md:h-[600px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide
                ? "translate-x-0"
                : index < currentSlide
                ? "-translate-x-full"
                : "translate-x-full"
            }`}
          >
            <div className={`${slide.backgroundColor} h-full relative`}>
              <div className="container mx-auto px-4 h-full flex items-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
                  {/* Content */}
                  <div className="text-white z-10 order-2 md:order-1">
                    <h2 className="text-sm md:text-base font-semibold mb-2 opacity-90">
                      {slide.subtitle}
                    </h2>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl mb-8 opacity-90 max-w-lg">
                      {slide.description}
                    </p>
                    {/* <Link
                      href={slide.buttonLink}
                      className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
                    >
                      {slide.buttonText}
                    </Link> */}
                  </div>

                  {/* Image */}
                  <div className="relative order-1 md:order-2 h-[300px] md:h-[500px]">
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 bg-opacity-20 hover:bg-opacity-30 text-pink-800 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Slide anterior"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 bg-opacity-20 hover:bg-opacity-30 text-pink-800 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Próximo slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white scale-125"
                : "bg-white bg-opacity-50 hover:bg-opacity-75"
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      {/* WhatsApp Button - Fixed Position */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <WhatsAppButton />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 right-10 bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-4 py-2 text-white font-semibold hidden md:block">
        <span className="text-sm text-purple-900">
          Frete Grátis: Guamá e Terra Firme
        </span>
      </div>
    </section>
  );
};

export default HeroBanner;
