import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Users, Clock, Shield } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppContact = () => {
    const message = 'Halo SLEEPY! Saya ingin bertanya tentang produk MOON STORE. Terima kasih! 🙏';
    const whatsappUrl = `https://wa.me/6281567966927?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleJoinGroup = () => {
    window.open('https://chat.whatsapp.com/IGBbxe2MpwY1T1UZ0Ss4LE?mode=ems_copy_t', '_blank');
  };

  const supportFeatures = [
    {
      icon: Clock,
      title: 'Support 24/7',
      description: 'Tim support siap membantu Anda kapan saja'
    },
    {
      icon: MessageCircle,
      title: 'Respon Cepat',
      description: 'Balasan dalam hitungan menit'
    },
    {
      icon: Shield,
      title: 'Terpercaya',
      description: 'Layanan customer service yang profesional'
    },
    {
      icon: Users,
      title: 'Komunitas',
      description: 'Bergabung dengan komunitas pengguna'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hubungi Kami
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Butuh bantuan? Tim support MOON STORE siap membantu Anda 24/7
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Info */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Informasi Kontak</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center p-6 bg-gray-700/50 rounded-lg">
                <div className="text-3xl mb-4">👤</div>
                <h3 className="text-xl font-semibold text-white mb-2">Owner</h3>
                <p className="text-2xl font-bold text-blue-400">SLEEPY</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">WhatsApp</h4>
                    <p className="text-gray-400">6281567966927</p>
                  </div>
                  <Button onClick={handleWhatsAppContact} className="bg-green-600 hover:bg-green-700">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Chat
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Grup WhatsApp</h4>
                    <p className="text-gray-400">Komunitas MOON STORE</p>
                  </div>
                  <Button onClick={handleJoinGroup} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                    <Users className="mr-2 h-4 w-4" />
                    Gabung
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support Features */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Mengapa Pilih Support Kami?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {supportFeatures.map((feature, index) => (
                  <div key={index} className="text-center p-4 bg-gray-700/30 rounded-lg">
                    <feature.icon className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                    <h4 className="text-white font-medium text-sm mb-1">{feature.title}</h4>
                    <p className="text-gray-400 text-xs">{feature.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card className="bg-gray-800/50 border-gray-700 mb-16">
          <CardHeader>
            <CardTitle className="text-white text-2xl text-center">Pertanyaan Umum</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Bagaimana cara pembayaran?</h4>
                  <p className="text-gray-400 text-sm">Kami menyediakan pembayaran otomatis (QRIS, e-wallet, bank transfer) dan manual via WhatsApp.</p>
                </div>
                
                <div className="p-4 bg-gray-700/30 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Berapa lama proses pengiriman?</h4>
                  <p className="text-gray-400 text-sm">Untuk produk digital, pengiriman dilakukan dalam hitungan menit setelah pembayaran dikonfirmasi.</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Apakah ada garansi?</h4>
                  <p className="text-gray-400 text-sm">Ya, kami memberikan garansi untuk semua produk sesuai dengan durasi yang tertera.</p>
                </div>
                
                <div className="p-4 bg-gray-700/30 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Bagaimana jika ada masalah?</h4>
                  <p className="text-gray-400 text-sm">Tim support kami siap membantu 24/7 melalui WhatsApp untuk menyelesaikan masalah Anda.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-8 rounded-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Siap Untuk Berbelanja?
          </h2>
          <p className="text-gray-300 mb-6">
            Hubungi kami sekarang atau langsung lihat koleksi produk kami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleWhatsAppContact} className="bg-green-600 hover:bg-green-700">
              <MessageCircle className="mr-2 h-4 w-4" />
              Chat WhatsApp
            </Button>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              <a href="/products" className="flex items-center">
                Lihat Produk
              </a>
            </Button>
          </div>
        </div>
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