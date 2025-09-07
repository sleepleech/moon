import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, CreditCard, MessageCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function Checkout() {
  const location = useLocation();
  const product = location.state?.product;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    notes: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('auto');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      if (paymentMethod === 'manual') {
        // Redirect to WhatsApp
        const message = `Halo SLEEPY! Saya ingin membeli:\n\n` +
          `📦 Produk: ${product?.name}\n` +
          `💰 Harga: ${product?.price}\n` +
          `⏰ Durasi: ${product?.duration}\n\n` +
          `Detail Pembeli:\n` +
          `👤 Nama: ${formData.name}\n` +
          `📧 Email: ${formData.email}\n` +
          `📱 WhatsApp: ${formData.whatsapp}\n` +
          `📝 Catatan: ${formData.notes || 'Tidak ada'}\n\n` +
          `Mohon konfirmasi untuk pembayaran manual. Terima kasih! 🙏`;
        
        const whatsappUrl = `https://wa.me/6281567966927?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        toast.success('Anda akan diarahkan ke WhatsApp untuk konfirmasi pembayaran manual!');
      } else {
        toast.success('Pesanan berhasil dibuat! Anda akan menerima invoice melalui email.');
      }
      
      setIsSubmitting(false);
    }, 2000);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Navigation />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Produk Tidak Ditemukan</h1>
          <p className="text-gray-400 mb-8">Silakan pilih produk terlebih dahulu.</p>
          <Button asChild>
            <Link to="/products">Kembali ke Produk</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" asChild className="text-gray-400 hover:text-white">
            <Link to="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Produk
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ringkasan Pesanan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-white">{product.name}</h3>
                  <p className="text-gray-400 text-sm">{product.duration}</p>
                  {product.description && (
                    <p className="text-gray-500 text-sm mt-1">{product.description}</p>
                  )}
                </div>
                <Badge variant="secondary" className="bg-blue-600 text-white">
                  {product.category}
                </Badge>
              </div>
              <Separator className="bg-gray-700" />
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Total Harga:</span>
                <span className="text-2xl font-bold text-blue-400">{product.price}</span>
              </div>
            </CardContent>
          </Card>

          {/* Checkout Form */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Informasi Pembeli</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-gray-300">Nama Lengkap *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-gray-300">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="contoh@email.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="whatsapp" className="text-gray-300">Nomor WhatsApp *</Label>
                    <Input
                      id="whatsapp"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      required
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="628xxxxxxxxxx"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="notes" className="text-gray-300">Catatan (Opsional)</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Catatan tambahan untuk pesanan Anda"
                      rows={3}
                    />
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                <div>
                  <Label className="text-gray-300 text-lg font-semibold mb-4 block">
                    Metode Pembayaran
                  </Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-4 rounded-lg border border-gray-600 hover:border-blue-500 transition-colors">
                      <RadioGroupItem value="auto" id="auto" />
                      <Label htmlFor="auto" className="flex-1 cursor-pointer">
                        <div className="flex items-center">
                          <CreditCard className="mr-2 h-5 w-5 text-blue-400" />
                          <div>
                            <div className="text-white font-medium">Otomatis (Payment Gateway)</div>
                            <div className="text-gray-400 text-sm">QRIS, E-wallet, Bank Transfer</div>
                          </div>
                        </div>
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 p-4 rounded-lg border border-gray-600 hover:border-green-500 transition-colors">
                      <RadioGroupItem value="manual" id="manual" />
                      <Label htmlFor="manual" className="flex-1 cursor-pointer">
                        <div className="flex items-center">
                          <MessageCircle className="mr-2 h-5 w-5 text-green-400" />
                          <div>
                            <div className="text-white font-medium">Manual (WhatsApp)</div>
                            <div className="text-gray-400 text-sm">Hubungi admin untuk konfirmasi</div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="mr-2 h-5 w-5" />
                      {paymentMethod === 'manual' ? 'Hubungi Admin' : 'Bayar Sekarang'}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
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