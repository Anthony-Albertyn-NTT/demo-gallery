import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { PaintingCard } from '@/components/paintings/PaintingCard';
import { paintings } from '@/data/mockData';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  const featuredPaintings = paintings.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-accent to-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Contemporary Art Collection
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-6 tracking-tight">
              Discover Exceptional
              <br />
              <span className="italic">Artwork</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-10 font-light">
              Curated paintings from emerging and established artists, 
              delivered directly to your home.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gallery" size="xl" asChild>
                <Link to="/catalogue">
                  View Collection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="gallery-outline" size="xl" asChild>
                <Link to="/artists">
                  Meet the Artists
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Featured Works
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light">
              Recent Acquisitions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredPaintings.map((painting, index) => (
              <div 
                key={painting.id} 
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
              >
                <PaintingCard painting={painting} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16">
            <Button variant="gallery-outline" size="lg" asChild>
              <Link to="/catalogue">
                View Full Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Story */}
      <section className="py-20 md:py-32 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-8 leading-relaxed">
              "Art is not what you see, but what you make others see."
            </h2>
            <p className="gallery-subheading text-lg mb-2">— Edgar Degas</p>
            <p className="text-muted-foreground mt-8 leading-relaxed">
              At Ant's Gallery, we believe that exceptional art should be accessible 
              to all who appreciate it. Each painting in our collection has been 
              carefully selected for its artistic merit, emotional resonance, 
              and ability to transform spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-serif text-xl mb-3">Worldwide Shipping</h3>
              <p className="text-muted-foreground text-sm">
                Complimentary insured delivery to your door, anywhere in the world.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl mb-3">Authenticity Guaranteed</h3>
              <p className="text-muted-foreground text-sm">
                Every artwork comes with a certificate of authenticity.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl mb-3">Secure Payment</h3>
              <p className="text-muted-foreground text-sm">
                Safe transactions with major credit cards via Stripe.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
