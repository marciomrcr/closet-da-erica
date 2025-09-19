"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HeaderProps {
  className?: string;
  onCategoryClick?: (categoryId: number) => void;
}

interface MenuItemProps {
  category: string;
  onClick: (category: string) => void;
  isMobile?: boolean;
  isLast?: boolean;
}

// Mapeamento dos nomes das categorias para IDs
const CATEGORY_NAME_TO_ID: Record<string, number> = {
  "Vestidos Longos": 1, // VESTIDOS_LONGOS
  Conjuntos: 2, // CONJUNTOS
  Jeans: 3, // JEANS
  "T-Shirts": 4, // T_SHIRTS
  Blusas: 5, // BLUSAS
  Saias: 6, // SAIAS
  Tubinhos: 7, // TUBINHOS
  Macaquinhos: 8, // MACAQUINHOS
};

const CATEGORIES = Object.keys(CATEGORY_NAME_TO_ID);

// Componente reutilizável para itens de menu
const MenuItem: React.FC<MenuItemProps> = ({
  category,
  onClick,
  isMobile = false,
  isLast = false,
}) => {
  const baseClasses =
    "text-gray-700 hover:text-pink-600 font-medium transition-colors cursor-pointer";
  const desktopClasses = baseClasses;
  const mobileClasses = `${baseClasses} block py-2 w-full text-left`;

  return (
    <li className={!isMobile && isLast ? "pr-6" : ""}>
      <button
        onClick={() => onClick(category)}
        className={isMobile ? mobileClasses : desktopClasses}
      >
        {category}
      </button>
    </li>
  );
};

export const Header: React.FC<HeaderProps> = ({
  className = "",
  onCategoryClick,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCategoryClick = (categoryName: string) => {
    const categoryId = CATEGORY_NAME_TO_ID[categoryName];
    if (categoryId && onCategoryClick) {
      onCategoryClick(categoryId);
      // Fechar menu mobile se estiver aberto
      setIsMenuOpen(false);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className={`bg-white shadow-md sticky top-0 z-50 ${className}`}>
      {/* Top Bar */}
      <div className="bg-pink-500 text-white text-sm py-2">
        <div className="container mx-auto px-4 text-center">
          <span>Frete Grátis no Guamá e Terra Firme</span>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={48}
            className="h-12 w-auto rounded-2xl"
          />
        </Link>
        <button
          onClick={toggleMenu}
          className="p-2 text-gray-700 hover:text-pink-600"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="border-t border-gray-200 ">
        <div className="container mx-auto px-4">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-between py-4">
            {/* Logo Desktop */}
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Logo"
                width={120}
                height={48}
                className="h-12 w-auto rounded-2xl"
              />
            </Link>

            {/* Menu Items */}
            <ul className="flex items-center space-x-8 ">
              {CATEGORIES.map((category, index) => (
                <MenuItem
                  key={category}
                  category={category}
                  onClick={handleCategoryClick}
                  isMobile={false}
                  isLast={index === CATEGORIES.length - 1}
                />
              ))}
            </ul>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <ul className="space-y-2">
                {CATEGORIES.map((category) => (
                  <MenuItem
                    key={category}
                    category={category}
                    onClick={handleCategoryClick}
                    isMobile={true}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
