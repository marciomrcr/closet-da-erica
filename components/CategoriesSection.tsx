import React from "react";
import { CategoriaBadge, categorias } from "../types/ProdutosCategorias";
import CategoryImage from "./CategoryImage";

interface CategoriesSectionProps {
  onCategoryClick: (categoryId: number) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onCategoryClick,
}) => {
  const handleCategoryClick = (categoryId: number) => {
    console.log("Badge clicado! ID da categoria:", categoryId); // Debug
    onCategoryClick(categoryId);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Nossas Categorias
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubra nossa coleção exclusiva de moda feminina, cuidadosamente
            selecionada para você
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categorias.map((categoria: CategoriaBadge) => (
            <button
              key={categoria.id}
              onClick={() => handleCategoryClick(categoria.id)}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-4 text-center transition-all duration-300 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-200"
            >
              <div className="relative z-10">
                <div className="mb-4 mx-auto w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:bg-pink-50 transition-colors">
                  <CategoryImage
                    src={categoria.image}
                    alt={categoria.name}
                    className="w-10 h-10 object-cover rounded-full"
                  />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                  {categoria.name}
                </h3>
              </div>

              {/* Efeito de hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 to-purple-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Badge de ativo */}
              {categoria.isActive && (
                <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-sm" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
