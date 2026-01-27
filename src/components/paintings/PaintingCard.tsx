import { Link } from 'react-router-dom';
import { Painting, mediumLabels } from '@/types';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Plus, Check } from 'lucide-react';

interface PaintingCardProps {
  painting: Painting;
}

export function PaintingCard({ painting }: PaintingCardProps) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(painting.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group gallery-card animate-fade-in">
      <Link to={`/painting/${painting.id}`} className="block">
        <div className="aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={painting.imageUrl}
            alt={painting.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </Link>
      
      <div className="p-4 md:p-6">
        <Link to={`/painting/${painting.id}`}>
          <h3 className="font-serif text-lg md:text-xl font-light mb-1 group-hover:text-muted-foreground transition-colors">
            {painting.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-1">
          {painting.artistName}
        </p>
        <p className="text-xs text-muted-foreground/70 mb-3">
          {mediumLabels[painting.medium]} · {painting.width} × {painting.height} cm
        </p>
        
        <div className="flex items-center justify-between">
          <span className="font-sans text-lg font-medium">
            {formatPrice(painting.price)}
          </span>
          
          <Button
            variant={inCart ? "gallery-outline" : "gallery"}
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              if (!inCart) addToCart(painting);
            }}
            disabled={inCart}
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
