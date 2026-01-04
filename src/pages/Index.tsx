"use client";

import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Index = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12 bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-lg shadow-md">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Safira Luxe
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Menghadirkan skincare premium dengan formula lembut dan efektif untuk membantu kulit tampak lebih sehat, cerah, dan glowing alami. Perawatan mewah untuk kulit yang terawat setiap hari.
          </p>
        </div>
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">Our Skincare Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Index;