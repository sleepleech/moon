import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Clock } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: string;
  duration: string;
  category: string;
  description?: string;
}

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  duration: string;
  category: string;
  categoryColor: string;
  description?: string;
  onBuyNow: (product: Product) => void;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  duration, 
  category, 
  categoryColor, 
  description,
  onBuyNow 
}: ProductCardProps) => {
  const product: Product = { id, name, price, duration, category, description };

  return (
    <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <Badge 
            variant="secondary" 
            className={`${categoryColor} text-white font-medium`}
          >
            {category}
          </Badge>
        </div>
        <CardTitle className="text-white text-lg leading-tight">{name}</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 pb-3">
        {description && (
          <p className="text-gray-400 text-sm mb-3">{description}</p>
        )}
        
        <div className="flex items-center text-gray-300 text-sm mb-3">
          <Clock className="h-4 w-4 mr-1" />
          <span>{duration}</span>
        </div>
        
        <div className="text-2xl font-bold text-blue-400">
          {price}
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button 
          onClick={() => onBuyNow(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Beli Sekarang
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;