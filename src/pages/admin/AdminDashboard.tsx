import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { paintings } from '@/data/mockData';
import { mediumLabels } from '@/types';
import { Package, Image, LogOut, Plus, Trash2, Eye, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'paintings' | 'orders'>('paintings');

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD-001',
      customerName: 'John Smith',
      email: 'john@example.com',
      items: ['Morning Mist'],
      total: 4500,
      status: 'pending' as const,
      date: '2024-01-15',
    },
    {
      id: 'ORD-002',
      customerName: 'Sarah Johnson',
      email: 'sarah@example.com',
      items: ['Resonance I', 'Fragments of Blue'],
      total: 14300,
      status: 'shipped' as const,
      date: '2024-01-14',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="font-serif text-xl font-light tracking-widest">
                ANT'S GALLERY
              </h1>
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Admin
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/" target="_blank">
                  <Eye className="h-4 w-4 mr-2" />
                  View Site
                </Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <Button
            variant={activeTab === 'paintings' ? 'gallery' : 'gallery-ghost'}
            onClick={() => setActiveTab('paintings')}
          >
            <Image className="h-4 w-4 mr-2" />
            Paintings
          </Button>
          <Button
            variant={activeTab === 'orders' ? 'gallery' : 'gallery-ghost'}
            onClick={() => setActiveTab('orders')}
          >
            <Package className="h-4 w-4 mr-2" />
            Orders
          </Button>
        </div>

        {/* Paintings Tab */}
        {activeTab === 'paintings' && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-light">Manage Paintings</h2>
              <Button variant="gallery" onClick={() => toast.info('Add painting form coming with database integration')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Painting
              </Button>
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Painting</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground hidden md:table-cell">Artist</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground hidden lg:table-cell">Medium</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Price</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Status</th>
                    <th className="text-right p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {paintings.map(painting => (
                    <tr key={painting.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 overflow-hidden bg-muted flex-shrink-0">
                            <img
                              src={painting.imageUrl}
                              alt={painting.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="font-serif">{painting.title}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">
                        {painting.artistName}
                      </td>
                      <td className="p-4 text-muted-foreground hidden lg:table-cell">
                        {mediumLabels[painting.medium]}
                      </td>
                      <td className="p-4">{formatPrice(painting.price)}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 text-xs rounded ${
                          painting.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {painting.available ? 'Available' : 'Sold'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toast.info('Delete functionality coming with database integration')}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-light">Manage Orders</h2>
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Order ID</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground hidden md:table-cell">Customer</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground hidden lg:table-cell">Items</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Total</th>
                    <th className="text-left p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Status</th>
                    <th className="text-right p-4 text-xs font-sans uppercase tracking-wide text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockOrders.map(order => (
                    <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-mono text-sm">{order.id}</td>
                      <td className="p-4 hidden md:table-cell">
                        <div>
                          <p>{order.customerName}</p>
                          <p className="text-xs text-muted-foreground">{order.email}</p>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground hidden lg:table-cell">
                        {order.items.join(', ')}
                      </td>
                      <td className="p-4">{formatPrice(order.total)}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 text-xs rounded ${
                          order.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-800'
                            : order.status === 'shipped'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toast.info('Mark as fulfilled - coming with database integration')}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
