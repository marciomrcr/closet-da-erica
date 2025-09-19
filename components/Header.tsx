"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className = "" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className={`bg-white shadow-md sticky top-0 z-50 ${className}`}>
      {/* Top Bar */}
      <div className="bg-pink-500 text-white text-sm py-2">
        <div className="container mx-auto px-4 text-center">
          <span>
            Frete Grátis para compras com entrega no Guamá e Terra Firme
          </span>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden container mx-auto px-4 py-4 flex justify-end">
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
      <nav className="border-t border-gray-200">
        <div className="container mx-auto px-4">
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8 py-4">
            <li>
              <Link
                href="/"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="group relative">
              <button className="text-gray-700 hover:text-pink-600 font-medium transition-colors flex items-center">
                Roupas
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </li>
            <li>
              <Link
                href="/vestidos"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Vestidos
              </Link>
            </li>
            <li>
              <Link
                href="/blusas"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Blusas
              </Link>
            </li>
            <li>
              <Link
                href="/calcas"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Calças
              </Link>
            </li>
            <li>
              <Link
                href="/shorts"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Shorts
              </Link>
            </li>
            <li>
              <Link
                href="/conjuntos"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                Conjuntos
              </Link>
            </li>
            <li>
              <Link
                href="/promocoes"
                className="text-red-600 hover:text-red-700 font-bold transition-colors"
              >
                Promoções
              </Link>
            </li>
          </ul>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              {/* Logo Mobile */}
              <div className="mb-4 pb-4 border-b border-gray-200">
                <Link href="/" className="flex justify-center">
                  <Image
                    src="/logo.png"
                    alt="Logo"
                    width={120}
                    height={48}
                    className="h-12 w-auto"
                  />
                </Link>
              </div>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/roupas"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Roupas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/vestidos"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Vestidos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blusas"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Blusas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/calcas"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Calças
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shorts"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Shorts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/conjuntos"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Conjuntos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/promocoes"
                    className="block py-2 text-red-600 hover:text-red-700 font-bold transition-colors"
                  >
                    Promoções
                  </Link>
                </li>
                <li className="border-t border-gray-200 pt-2 mt-2">
                  <Link
                    href="/login"
                    className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
