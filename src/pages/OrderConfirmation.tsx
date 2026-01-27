import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';

const OrderConfirmation = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
        <div className="max-w-lg mx-auto animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-border rounded-full bg-accent">
            <CheckCircle className="w-10 h-10 text-foreground" />
          </div>
          
          <h1 className="font-serif text-3xl md:text-4xl font-light mb-4">
            Thank You for Your Order
          </h1>
          
          <p className="text-muted-foreground mb-4">
            Your order has been received and is being processed.
          </p>
          
          <p className="text-sm text-muted-foreground mb-10">
            You will receive an email confirmation shortly with your order details 
            and tracking information once your artwork has been shipped.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gallery" size="lg" asChild>
              <Link to="/catalogue">
                Continue Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="gallery-outline" size="lg" asChild>
              <Link to="/">
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderConfirmation;
