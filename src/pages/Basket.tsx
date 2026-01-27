import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { mediumLabels } from '@/types';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

const Basket = () => {
  const { items, removeFromCart, totalAmount } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
          <div className="max-w-md mx-auto animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-border rounded-full">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-light mb-4">
              Your Basket is Empty
            </h1>
            <p className="text-muted-foreground mb-8">
              Discover our collection of exceptional artwork and find pieces 
              that speak to you.
            </p>
            <Button variant="gallery" size="lg" asChild>
              <Link to="/catalogue">
                Browse Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            {items.length} {items.length === 1 ? 'Item' : 'Items'}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light">
            Your Basket
          </h1>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Items */}
          <div className="space-y-6 mb-12">
            {items.map((item, index) => (
              <div 
                key={item.painting.id}
                className="flex gap-6 p-4 bg-card border border-border opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <Link to={`/painting/${item.painting.id}`} className="flex-shrink-0">
                  <div className="w-24 h-32 md:w-32 md:h-40 overflow-hidden bg-muted">
                    <img
                      src={item.painting.imageUrl}
                      alt={item.painting.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <Link to={`/painting/${item.painting.id}`}>
                      <h3 className="font-serif text-lg md:text-xl font-light mb-1 hover:text-muted-foreground transition-colors">
                        {item.painting.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.painting.artistName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {mediumLabels[item.painting.medium]} · {item.painting.width} × {item.painting.height} cm
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-lg">
                      {formatPrice(item.painting.price)}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromCart(item.painting.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total</p>
                <p className="font-serif text-3xl md:text-4xl font-light">
                  {formatPrice(totalAmount)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Includes worldwide shipping & insurance
                </p>
              </div>

              <Button variant="gallery" size="xl" asChild>
                <Link to="/checkout">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Basket;
