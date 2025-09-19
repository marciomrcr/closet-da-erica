import React from 'react';
import ProductGrid from './ProductGrid';
import { ProdutosEmDestaque, CATEGORIA_MAPPING, CategoriasBadges, Produto } from '../types/ProdutosCategorias';

interface CategoryProductSectionProps {
  selectedCategoryId: number | null;
}

export const CategoryProductSection: React.FC<CategoryProductSectionProps> = ({ selectedCategoryId }) => {
  if (!selectedCategoryId) return null;

  // Encontrar a categoria selecionada
  const selectedCategory = Object.values(CategoriasBadges).find((_, index) => index + 1 === selectedCategoryId);
  
  if (!selectedCategory) return null;

  // Obter as categorias de produtos correspondentes usando o mapeamento
  const mappedCategories = CATEGORIA_MAPPING[selectedCategory as CategoriasBadges];
  
  if (!mappedCategories) return null;

  // Filtrar produtos baseado nas categorias mapeadas
  const filteredProducts = ProdutosEmDestaque.filter((product: Produto) => 
    mappedCategories.includes(product.category)
  );

  console.log('Categoria selecionada:', selectedCategory);
  console.log('Categorias mapeadas:', mappedCategories);
  console.log('Produtos filtrados:', filteredProducts);

  if (filteredProducts.length === 0) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {selectedCategory}
        </h2>
        <p className="text-gray-600">
          Em breve teremos produtos nesta categoria!
        </p>
      </div>
    );
  }

  // Limitar a 8 produtos
  const displayProducts = filteredProducts.slice(0, 8);

  return (
    <div id="category-products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {selectedCategory}
          </h2>
          {filteredProducts.length > 8 && (
            <a 
              href="#" 
              className="text-pink-600 hover:text-pink-700 font-medium transition-colors"
            >
              Ver todos ({filteredProducts.length})
            </a>
          )}
        </div>
        <ProductGrid 
           title={selectedCategory}
           products={displayProducts}
           viewAllLink={filteredProducts.length > 8 ? "#" : undefined}
         />
      </div>
    </div>
  );
};