"use client";

import Image from "next/image";
import React from "react";

interface CategoryImageProps {
  src: string;
  alt: string;
  className?: string;
}

const CategoryImage: React.FC<CategoryImageProps> = ({
  src,
  alt,
  className = "",
}) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={300}
      height={375}
      className={`w-full h-full object-cover ${className}`}
      unoptimized
    />
  );
};

export default CategoryImage;
