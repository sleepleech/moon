import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import { Moon, Star, ShoppingBag, Users, Shield, Zap } from 'lucide-react';

export default function Index() {
  const features = [
    {
      icon: Shield,
      title: 'Aman & Terpercaya',
      description: 'Transaksi aman dengan berbagai metode pembayaran'
    },
    {
      icon: Zap,
      title: 'Proses Cepat',
      description: 'Pengiriman produk digital dalam hitungan menit'
    },
    {
      icon: Users,
      title: 'Support 24/7',
      description: 'Tim support siap membantu kapan saja'
    }
  ];

  const backgroundPattern = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E";

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-950">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `url("${backgroundPattern}")` }}
        ></div>
        
        <div className="container mx-auto px-4 py-24 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Moon className="h-20 w-20 text-blue-400 animate-pulse" />
                <div className="absolute -top-2 -right-2">
                  <Star className="h-8 w-8 text-yellow-400 animate-bounce" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
              MOON STORE
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 font-light">
              Always Be Happy ✨
            </p>
            
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Platform e-commerce terpercaya untuk subscription premium dan robux. 
              Dapatkan akses ke berbagai layanan digital dengan harga terbaik.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                <Link to="/products">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Belanja Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-lg px-8 py-6">
                <Link to="/contact">
                  Hubungi Kami
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Mengapa Pilih MOON STORE?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Kami menyediakan layanan terbaik dengan kualitas premium untuk kepuasan pelanggan
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <feature.icon className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Untuk Berbelanja?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Jelajahi koleksi produk digital kami dan temukan yang sesuai dengan kebutuhan Anda
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
            <Link to="/products">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Lihat Semua Produk
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-4">
            <Moon className="h-8 w-8 text-blue-400 mr-2" />
            <span className="text-xl font-bold text-white">MOON STORE</span>
          </div>
          <p className="text-gray-400 mb-2">Always Be Happy ✨</p>
          <p className="text-gray-500 text-sm">© 2025 MOON STORE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}