import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Product {
  id: string;
  name: string;
  price: string;
  duration: string;
  category: string;
  description?: string;
}

export default function Products() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    navigate('/checkout', { state: { product } });
  };

  const categories = {
    private: {
      name: '🔴 PRIVATE (1 USER)',
      color: 'bg-red-600',
      products: [
        { id: 'netflix-1m', name: 'Netflix Premium', price: 'Rp 25.000', duration: '1 Bulan', description: 'Akses premium untuk 1 user' },
        { id: 'spotify-1m', name: 'Spotify Premium', price: 'Rp 15.000', duration: '1 Bulan', description: 'Musik tanpa iklan' },
        { id: 'disney-1m', name: 'Disney+ Hotstar', price: 'Rp 20.000', duration: '1 Bulan', description: 'Film dan series terbaru' },
        { id: 'youtube-1m', name: 'YouTube Premium', price: 'Rp 18.000', duration: '1 Bulan', description: 'Tanpa iklan + YouTube Music' },
        { id: 'canva-1m', name: 'Canva Pro', price: 'Rp 30.000', duration: '1 Bulan', description: 'Design tools premium' },
      ]
    },
    sharing: {
      name: '🔵 SHARING (PROFIL)',
      color: 'bg-blue-600',
      products: [
        { id: 'netflix-sharing', name: 'Netflix Sharing', price: 'Rp 15.000', duration: '1 Bulan', description: 'Akses sharing dengan profil terpisah' },
        { id: 'spotify-sharing', name: 'Spotify Sharing', price: 'Rp 10.000', duration: '1 Bulan', description: 'Akses sharing premium' },
        { id: 'disney-sharing', name: 'Disney+ Sharing', price: 'Rp 12.000', duration: '1 Bulan', description: 'Sharing dengan profil sendiri' },
        { id: 'prime-sharing', name: 'Amazon Prime Sharing', price: 'Rp 18.000', duration: '1 Bulan', description: 'Video dan benefits lainnya' },
      ]
    },
    others: {
      name: '🟡 LAINNYA',
      color: 'bg-yellow-600',
      products: [
        { id: 'office-365', name: 'Microsoft Office 365', price: 'Rp 45.000', duration: '1 Bulan', description: 'Suite aplikasi office lengkap' },
        { id: 'adobe-cc', name: 'Adobe Creative Cloud', price: 'Rp 85.000', duration: '1 Bulan', description: 'All Adobe apps' },
        { id: 'grammarly', name: 'Grammarly Premium', price: 'Rp 35.000', duration: '1 Bulan', description: 'AI writing assistant' },
        { id: 'nordvpn', name: 'NordVPN', price: 'Rp 25.000', duration: '1 Bulan', description: 'VPN premium dan aman' },
      ]
    },
    robux: {
      name: '💠 ROBUX via Game Pass',
      color: 'bg-purple-600',
      products: [
        { id: 'robux-400', name: '400 Robux', price: 'Rp 8.000', duration: 'Instant', description: 'Via Game Pass method' },
        { id: 'robux-800', name: '800 Robux', price: 'Rp 15.000', duration: 'Instant', description: 'Via Game Pass method' },
        { id: 'robux-1700', name: '1700 Robux', price: 'Rp 30.000', duration: 'Instant', description: 'Via Game Pass method' },
        { id: 'robux-4500', name: '4500 Robux', price: 'Rp 75.000', duration: 'Instant', description: 'Via Game Pass method' },
        { id: 'robux-10000', name: '10000 Robux', price: 'Rp 150.000', duration: 'Instant', description: 'Via Game Pass method' },
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Produk Kami
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pilih dari berbagai kategori produk digital premium dengan harga terjangkau
          </p>
        </div>

        <Tabs defaultValue="private" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-gray-800 mb-8">
            <TabsTrigger value="private" className="text-xs md:text-sm">🔴 PRIVATE</TabsTrigger>
            <TabsTrigger value="sharing" className="text-xs md:text-sm">🔵 SHARING</TabsTrigger>
            <TabsTrigger value="others" className="text-xs md:text-sm">🟡 LAINNYA</TabsTrigger>
            <TabsTrigger value="robux" className="text-xs md:text-sm">💠 ROBUX</TabsTrigger>
          </TabsList>

          {Object.entries(categories).map(([key, category]) => (
            <TabsContent key={key} value={key} className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {category.name}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    duration={product.duration}
                    category={category.name}
                    categoryColor={category.color}
                    description={product.description}
                    onBuyNow={handleBuyNow}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 mb-2">Always Be Happy ✨</p>
          <p className="text-gray-500 text-sm">© 2025 MOON STORE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}