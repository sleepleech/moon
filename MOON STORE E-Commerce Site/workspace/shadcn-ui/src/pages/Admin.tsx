import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Settings, Package, DollarSign, Users, CheckCircle, Clock, Edit } from 'lucide-react';
import { toast } from 'sonner';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Mock data
  const [products, setProducts] = useState([
    { id: 1, name: 'Netflix Premium', price: 'Rp 25.000', stock: 10, category: 'Private' },
    { id: 2, name: 'Spotify Premium', price: 'Rp 15.000', stock: 15, category: 'Private' },
    { id: 3, name: 'Netflix Sharing', price: 'Rp 15.000', stock: 8, category: 'Sharing' },
  ]);

  const [orders, setOrders] = useState([
    { id: 1, customer: 'John Doe', product: 'Netflix Premium', amount: 'Rp 25.000', status: 'pending', date: '2025-01-07' },
    { id: 2, customer: 'Jane Smith', product: 'Spotify Premium', amount: 'Rp 15.000', status: 'completed', date: '2025-01-06' },
    { id: 3, customer: 'Bob Wilson', product: 'Netflix Sharing', amount: 'Rp 15.000', status: 'pending', date: '2025-01-07' },
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'sleepy123') {
      setIsAuthenticated(true);
      toast.success('Login berhasil! Selamat datang SLEEPY 👋');
    } else {
      toast.error('Password salah!');
    }
  };

  const handleConfirmPayment = (orderId: number) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'completed' } : order
    ));
    toast.success('Pembayaran dikonfirmasi!');
  };

  const handleUpdateStock = (productId: number, newStock: number) => {
    setProducts(products.map(product => 
      product.id === productId ? { ...product, stock: newStock } : product
    ));
    toast.success('Stok berhasil diupdate!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-md mx-auto bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Admin Login</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="password" className="text-gray-300">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white"
                    placeholder="Masukkan password admin"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Login
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Admin Panel
          </h1>
          <p className="text-gray-400">Selamat datang, SLEEPY! 👋</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">Total Produk</p>
                  <p className="text-2xl font-bold text-white">{products.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-green-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">Total Pesanan</p>
                  <p className="text-2xl font-bold text-white">{orders.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-white">
                    {orders.filter(o => o.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-purple-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-400">Completed</p>
                  <p className="text-2xl font-bold text-white">
                    {orders.filter(o => o.status === 'completed').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800">
            <TabsTrigger value="orders">Kelola Pesanan</TabsTrigger>
            <TabsTrigger value="products">Kelola Produk</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Daftar Pesanan</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300">Customer</TableHead>
                      <TableHead className="text-gray-300">Produk</TableHead>
                      <TableHead className="text-gray-300">Jumlah</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                      <TableHead className="text-gray-300">Tanggal</TableHead>
                      <TableHead className="text-gray-300">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id} className="border-gray-700">
                        <TableCell className="text-white">{order.customer}</TableCell>
                        <TableCell className="text-white">{order.product}</TableCell>
                        <TableCell className="text-white">{order.amount}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={order.status === 'completed' ? 'default' : 'secondary'}
                            className={order.status === 'completed' ? 'bg-green-600' : 'bg-yellow-600'}
                          >
                            {order.status === 'completed' ? 'Selesai' : 'Pending'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-white">{order.date}</TableCell>
                        <TableCell>
                          {order.status === 'pending' && (
                            <Button 
                              size="sm" 
                              onClick={() => handleConfirmPayment(order.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Konfirmasi
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Kelola Produk</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300">Nama Produk</TableHead>
                      <TableHead className="text-gray-300">Harga</TableHead>
                      <TableHead className="text-gray-300">Stok</TableHead>
                      <TableHead className="text-gray-300">Kategori</TableHead>
                      <TableHead className="text-gray-300">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} className="border-gray-700">
                        <TableCell className="text-white">{product.name}</TableCell>
                        <TableCell className="text-white">{product.price}</TableCell>
                        <TableCell className="text-white">{product.stock}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-blue-600">
                            {product.category}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-gray-800 border-gray-700">
                              <DialogHeader>
                                <DialogTitle className="text-white">Edit Produk</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label className="text-gray-300">Stok Baru</Label>
                                  <Input
                                    type="number"
                                    defaultValue={product.stock}
                                    className="bg-gray-700 border-gray-600 text-white"
                                    onChange={(e) => {
                                      const newStock = parseInt(e.target.value);
                                      if (!isNaN(newStock)) {
                                        handleUpdateStock(product.id, newStock);
                                      }
                                    }}
                                  />
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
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