import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import { DeliveryAddress } from '@/types';
import { ArrowLeft, Lock } from 'lucide-react';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [address, setAddress] = useState<DeliveryAddress>({
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    phone: '',
    email: '',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const requiredFields = ['fullName', 'addressLine1', 'city', 'postalCode', 'country', 'phone', 'email'];
    const missingFields = requiredFields.filter(field => !address[field as keyof DeliveryAddress]);
    
    if (missingFields.length > 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing (will be replaced with Stripe)
    setTimeout(() => {
      toast.success('Order placed successfully! (Demo mode - Stripe integration coming soon)');
      clearCart();
      navigate('/order-confirmation');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-20 text-center">
          <h1 className="font-serif text-3xl mb-4">No Items to Checkout</h1>
          <Button variant="gallery-outline" asChild>
            <Link to="/catalogue">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Browse Collection
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Breadcrumb */}
        <div className="mb-8 animate-fade-in">
          <Link 
            to="/basket" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Basket
          </Link>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3 animate-fade-in">
              <h1 className="font-serif text-3xl md:text-4xl font-light mb-8">
                Delivery Details
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={address.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={address.fullName}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={address.phone}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="gallery-divider" />

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="addressLine1">Address Line 1 *</Label>
                    <Input
                      id="addressLine1"
                      name="addressLine1"
                      value={address.addressLine1}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="addressLine2">Address Line 2</Label>
                    <Input
                      id="addressLine2"
                      name="addressLine2"
                      value={address.addressLine2}
                      onChange={handleInputChange}
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={address.city}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State / County</Label>
                      <Input
                        id="state"
                        name="state"
                        value={address.state}
                        onChange={handleInputChange}
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={address.postalCode}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country *</Label>
                      <Input
                        id="country"
                        name="country"
                        value={address.country}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>

                <div className="gallery-divider" />

                <Button 
                  type="submit" 
                  variant="gallery" 
                  size="xl" 
                  className="w-full"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    'Processing...'
                  ) : (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Pay {formatPrice(totalAmount)}
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Your payment is secured with SSL encryption
                </p>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2 animate-slide-in-right">
              <div className="bg-accent p-6 md:p-8 sticky top-28">
                <h2 className="font-serif text-xl font-light mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map(item => (
                    <div key={item.painting.id} className="flex gap-4">
                      <div className="w-16 h-20 overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={item.painting.imageUrl}
                          alt={item.painting.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-sm font-light">
                          {item.painting.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.painting.artistName}
                        </p>
                        <p className="text-sm mt-1">
                          {formatPrice(item.painting.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="gallery-divider mb-6" />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping & Insurance</span>
                    <span>Included</span>
                  </div>
                </div>

                <div className="gallery-divider my-6" />

                <div className="flex justify-between items-baseline">
                  <span className="font-serif text-lg">Total</span>
                  <span className="font-serif text-2xl">{formatPrice(totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
