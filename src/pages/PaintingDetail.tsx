import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { paintings } from '@/data/mockData';
import { mediumLabels } from '@/types';
import { ArrowLeft, Plus, Check } from 'lucide-react';

const PaintingDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, isInCart } = useCart();
  
  const painting = paintings.find(p => p.id === id);
  const inCart = painting ? isInCart(painting.id) : false;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (!painting) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-20 text-center">
          <h1 className="font-serif text-3xl mb-4">Painting Not Found</h1>
          <Button variant="gallery-outline" asChild>
            <Link to="/catalogue">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Catalogue
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
        {/* Breadcrumb */}
        <div className="mb-8 animate-fade-in">
          <Link 
            to="/catalogue" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalogue
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          {/* Image */}
          <div className="animate-fade-in">
            <div className="aspect-[4/5] bg-muted overflow-hidden">
              <img
                src={painting.imageUrl}
                alt={painting.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="animate-slide-in-right">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              {painting.year}
            </p>
            
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4">
              {painting.title}
            </h1>
            
            <Link 
              to={`/artists`}
              className="text-lg text-muted-foreground hover:text-foreground transition-colors gallery-link"
            >
              {painting.artistName}
            </Link>

            <div className="gallery-divider my-8" />

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Medium</span>
                <span>{mediumLabels[painting.medium]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Dimensions</span>
                <span>{painting.width} × {painting.height} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Year</span>
                <span>{painting.year}</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-10">
              {painting.description}
            </p>

            <div className="gallery-divider mb-8" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Price</p>
                <p className="font-serif text-3xl md:text-4xl font-light">
                  {formatPrice(painting.price)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Includes worldwide shipping & insurance
                </p>
              </div>

              <Button
                variant={inCart ? "gallery-outline" : "gallery"}
                size="xl"
                onClick={() => !inCart && addToCart(painting)}
                disabled={inCart}
                className="w-full sm:w-auto"
              >
                {inCart ? (
                  <>
                    <Check className="h-5 w-5" />
                    In Basket
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    Add to Basket
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PaintingDetail;
