"use client";

import { CategoriesSection } from "@/components/CategoriesSection";
import { CategoryProductSection } from "@/components/CategoryProductSection";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import { ProdutosEmDestaque } from "@/types/ProdutosCategorias";
import React, { useState } from "react";

const HomePage: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const handleCategoryClick = (categoryId: number) => {
    console.log('Categoria selecionada:', categoryId); // Debug
    setSelectedCategoryId(categoryId);
    
    // Aguardar um pouco para o componente renderizar antes de fazer scroll
    setTimeout(() => {
      const categoryElement = document.getElementById('category-products');
      console.log('Elemento encontrado:', categoryElement); // Debug
      if (categoryElement) {
        categoryElement.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header onCategoryClick={handleCategoryClick} />

      {/* Hero Banner */}
      <HeroBanner />

      {/* Categories Section */}
      <CategoriesSection 
        onCategoryClick={handleCategoryClick}
      />

      {/* Category Products Section */}
      <CategoryProductSection selectedCategoryId={selectedCategoryId} />

      {/* Featured Products */}
      <ProductGrid
        title="Produtos em Destaque"
        products={ProdutosEmDestaque}
        viewAllLink="/produtos"
        className="bg-white"
      />

      {/* Footer */}
      <Footer onCategoryClick={handleCategoryClick} />
    </div>
  );
};

export default HomePage;
