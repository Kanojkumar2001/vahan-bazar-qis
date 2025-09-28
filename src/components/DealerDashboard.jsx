import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Users,
  Car,
  DollarSign,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Star,
  Eye,
  Edit,
  Plus,
  Filter,
  Download,
  BarChart3,
  PieChart,
  Activity
} from "lucide-react";

const DealerDashboard = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Sample dealer data
  const dealerStats = {
    totalVehicles: 45,
    soldThisMonth: 12,
    pendingSales: 8,
    totalRevenue: 1850000,
    monthlyRevenue: 450000,
    testRidesBooked: 25,
    customerInquiries: 18,
    averageRating: 4.6,
    totalReviews: 156
  };

  const recentSales = [
    {
      id: 1,
      customer: "Rajesh Kumar",
      vehicle: "Honda Activa 6G",
      price: 75000,
      date: "2024-01-15",
      status: "completed",
      phone: "+91 98765 43210"
    },
    {
      id: 2,
      customer: "Priya Sharma",
      vehicle: "Bajaj Pulsar 150",
      price: 95000,
      date: "2024-01-14",
      status: "pending",
      phone: "+91 98765 43211"
    },
    {
      id: 3,
      customer: "Amit Singh",
      vehicle: "TVS Apache RTR 160",
      price: 125000,
      date: "2024-01-13",
      status: "completed",
      phone: "+91 98765 43212"
    }
  ];

  const testRideBookings = [
    {
      id: 1,
      customer: "Sneha Patel",
      vehicle: "Yamaha FZ-S V3",
      date: "2024-01-16",
      time: "10:00 AM",
      status: "confirmed",
      phone: "+91 98765 43213"
    },
    {
      id: 2,
      customer: "Vikram Reddy",
      vehicle: "Royal Enfield Classic 350",
      date: "2024-01-16",
      time: "2:00 PM",
      status: "pending",
      phone: "+91 98765 43214"
    }
  ];

  const inventory = [
    {
      id: 1,
      name: "Honda Activa 6G",
      brand: "Honda",
      price: 75000,
      stock: 5,
      category: "scooter",
      status: "available"
    },
    {
      id: 2,
      name: "Bajaj Pulsar 150",
      brand: "Bajaj",
      price: 95000,
      stock: 3,
      category: "bike",
      status: "low_stock"
    },
    {
      id: 3,
      name: "TVS Apache RTR 160",
      brand: "TVS",
      price: 125000,
      stock: 0,
      category: "bike",
      status: "out_of_stock"
    }
  ];

  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${(price / 1000).toFixed(0)}K`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      case 'available': return 'bg-green-500';
      case 'low_stock': return 'bg-yellow-500';
      case 'out_of_stock': return 'bg-red-500';
      case 'confirmed': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      case 'available': return 'Available';
      case 'low_stock': return 'Low Stock';
      case 'out_of_stock': return 'Out of Stock';
      case 'confirmed': return 'Confirmed';
      default: return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Dealer Dashboard</h1>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Vehicles</p>
                <p className="text-2xl font-bold">{dealerStats.totalVehicles}</p>
              </div>
              <Car className="w-8 h-8 text-primary" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-600">+12% this month</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sales This Month</p>
                <p className="text-2xl font-bold">{dealerStats.soldThisMonth}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-600">+8% from last month</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">{formatPrice(dealerStats.monthlyRevenue)}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-600">+15% from last month</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Customer Rating</p>
                <p className="text-2xl font-bold">{dealerStats.averageRating}</p>
              </div>
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <span className="text-sm text-muted-foreground">({dealerStats.totalReviews} reviews)</span>
            </div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="bookings">Test Rides</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Sales</h3>
                <div className="space-y-4">
                  {recentSales.slice(0, 3).map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <div>
                        <p className="font-medium">{sale.customer}</p>
                        <p className="text-sm text-muted-foreground">{sale.vehicle}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatPrice(sale.price)}</p>
                        <Badge className={`${getStatusColor(sale.status)} text-white text-xs`}>
                          {getStatusText(sale.status)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Upcoming Test Rides</h3>
                <div className="space-y-4">
                  {testRideBookings.slice(0, 3).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <div>
                        <p className="font-medium">{booking.customer}</p>
                        <p className="text-sm text-muted-foreground">{booking.vehicle}</p>
                        <p className="text-xs text-muted-foreground">{booking.date} at {booking.time}</p>
                      </div>
                      <Badge className={`${getStatusColor(booking.status)} text-white text-xs`}>
                        {getStatusText(booking.status)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="mt-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Sales Management</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Sale
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Customer</th>
                      <th className="text-left p-3">Vehicle</th>
                      <th className="text-left p-3">Price</th>
                      <th className="text-left p-3">Date</th>
                      <th className="text-left p-3">Status</th>
                      <th className="text-left p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSales.map((sale) => (
                      <tr key={sale.id} className="border-b">
                        <td className="p-3">
                          <div>
                            <p className="font-medium">{sale.customer}</p>
                            <p className="text-sm text-muted-foreground">{sale.phone}</p>
                          </div>
                        </td>
                        <td className="p-3">{sale.vehicle}</td>
                        <td className="p-3 font-medium">{formatPrice(sale.price)}</td>
                        <td className="p-3">{new Date(sale.date).toLocaleDateString()}</td>
                        <td className="p-3">
                          <Badge className={`${getStatusColor(sale.status)} text-white`}>
                            {getStatusText(sale.status)}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="mt-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Inventory Management</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Vehicle
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {inventory.map((item) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">{item.brand}</p>
                      </div>
                      <Badge className={`${getStatusColor(item.status)} text-white`}>
                        {getStatusText(item.status)}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="font-medium">{formatPrice(item.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Stock:</span>
                        <span className="font-medium">{item.stock} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Category:</span>
                        <span className="font-medium capitalize">{item.category}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="mt-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Test Ride Bookings</h3>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Booking
                </Button>
              </div>

              <div className="space-y-4">
                {testRideBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="font-medium">{booking.customer}</p>
                        <p className="text-sm text-muted-foreground">{booking.phone}</p>
                      </div>
                      <div>
                        <p className="font-medium">{booking.vehicle}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(booking.date).toLocaleDateString()} at {booking.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`${getStatusColor(booking.status)} text-white`}>
                        {getStatusText(booking.status)}
                      </Badge>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Sales Analytics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">This Month</span>
                    <span className="font-medium">{dealerStats.soldThisMonth} vehicles</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-medium">{formatPrice(dealerStats.monthlyRevenue)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Average Sale Price</span>
                    <span className="font-medium">{formatPrice(dealerStats.monthlyRevenue / dealerStats.soldThisMonth)}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Customer Insights</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Test Rides Booked</span>
                    <span className="font-medium">{dealerStats.testRidesBooked}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Customer Inquiries</span>
                    <span className="font-medium">{dealerStats.customerInquiries}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Conversion Rate</span>
                    <span className="font-medium">{(dealerStats.soldThisMonth / dealerStats.customerInquiries * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DealerDashboard;
