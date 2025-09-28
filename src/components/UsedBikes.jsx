import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  Star, 
  Fuel, 
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  Upload,
  Camera,
  ArrowLeft
} from "lucide-react";
import { useApp } from '@/context/AppContext';

const UsedBikes = ({ onBack }) => {
  const { wishlist, toggleWishlist } = useApp();
  const [activeTab, setActiveTab] = useState('browse');
  const [showSellForm, setShowSellForm] = useState(false);

  // Sample used bikes data
  const usedBikes = [
    {
      id: "ub1",
      name: "Honda Activa 6G",
      brand: "Honda",
      year: 2022,
      price: 45000,
      originalPrice: 75000,
      mileage: 12000,
      fuelType: "Petrol",
      engineCapacity: 110,
      category: "scooter",
      location: "Mumbai, Maharashtra",
      ownerType: "First Owner",
      condition: "Excellent",
      description: "Well maintained scooter, single owner, all service records available.",
      image: "/assets/electric-scooter-2.jpg",
      rating: 4.5,
      reviews: 12,
      postedDate: "2 days ago",
      features: ["Single Owner", "Service History", "No Accidents", "Good Condition"]
    },
    {
      id: "ub2",
      name: "Bajaj Pulsar 150",
      brand: "Bajaj",
      year: 2021,
      price: 65000,
      originalPrice: 95000,
      mileage: 18000,
      fuelType: "Petrol",
      engineCapacity: 150,
      category: "bike",
      location: "Delhi, NCR",
      ownerType: "Second Owner",
      condition: "Good",
      description: "Sporty bike with good performance, recently serviced.",
      image: "/assets/hero-bike.jpg",
      rating: 4.2,
      reviews: 8,
      postedDate: "1 week ago",
      features: ["Recently Serviced", "Good Performance", "Sporty Design"]
    },
    {
      id: "ub3",
      name: "TVS Apache RTR 160",
      brand: "TVS",
      year: 2020,
      price: 75000,
      originalPrice: 125000,
      mileage: 25000,
      fuelType: "Petrol",
      engineCapacity: 160,
      category: "bike",
      location: "Bangalore, Karnataka",
      ownerType: "First Owner",
      condition: "Very Good",
      description: "Well maintained bike, all accessories included.",
      image: "/assets/sport-bike.jpg",
      rating: 4.6,
      reviews: 15,
      postedDate: "3 days ago",
      features: ["First Owner", "All Accessories", "Well Maintained", "Service History"]
    },
    {
      id: "ub4",
      name: "Yamaha FZ-S V3",
      brand: "Yamaha",
      year: 2023,
      price: 85000,
      originalPrice: 110000,
      mileage: 8000,
      fuelType: "Petrol",
      engineCapacity: 149,
      category: "bike",
      location: "Pune, Maharashtra",
      ownerType: "First Owner",
      condition: "Excellent",
      description: "Like new condition, very low mileage, urgent sale.",
      image: "/assets/sport-bike.jpg",
      rating: 4.8,
      reviews: 6,
      postedDate: "1 day ago",
      features: ["Like New", "Low Mileage", "Urgent Sale", "First Owner"]
    }
  ];

  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${(price / 1000).toFixed(0)}K`;
  };

  const UsedBikeCard = ({ bike }) => {
    const isInWishlist = wishlist.includes(bike.id);

    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative">
          <img 
            src={bike.image} 
            alt={bike.name}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <Badge className="bg-green-500 text-white">Used</Badge>
            <Badge variant="secondary">{bike.condition}</Badge>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-3 right-3 bg-white/80 hover:bg-white"
            onClick={() => toggleWishlist(bike.id)}
          >
            <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current text-red-500' : ''}`} />
          </Button>
        </div>

        <div className="p-4">
          <div className="mb-3">
            <div className="text-sm text-muted-foreground mb-1">{bike.brand}</div>
            <h3 className="font-semibold text-lg mb-2">{bike.name}</h3>
            
            <div className="flex items-center gap-2 text-sm mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-medium">{bike.rating}</span>
              </div>
              <span className="text-muted-foreground">({bike.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{bike.year} • {bike.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{bike.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="w-4 h-4" />
              <span>{bike.fuelType} • {bike.engineCapacity}cc</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xl font-bold text-primary">{formatPrice(bike.price)}</div>
              <div className="text-sm text-muted-foreground line-through">
                {formatPrice(bike.originalPrice)}
              </div>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>{bike.ownerType}</div>
              <div>{bike.postedDate}</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Phone className="w-4 h-4 mr-2" />
              Call
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const SellBikeForm = () => {
    const [formData, setFormData] = useState({
      brand: '',
      model: '',
      year: '',
      price: '',
      mileage: '',
      fuelType: '',
      engineCapacity: '',
      condition: '',
      location: '',
      description: '',
      ownerType: '',
      images: []
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      // Handle form submission
      console.log('Sell bike form submitted:', formData);
      alert('Your bike listing has been submitted for review!');
      setShowSellForm(false);
    };

    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Sell Your Bike</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Brand</label>
                <Select value={formData.brand} onValueChange={(value) => setFormData({...formData, brand: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Honda">Honda</SelectItem>
                    <SelectItem value="Bajaj">Bajaj</SelectItem>
                    <SelectItem value="TVS">TVS</SelectItem>
                    <SelectItem value="Yamaha">Yamaha</SelectItem>
                    <SelectItem value="Royal Enfield">Royal Enfield</SelectItem>
                    <SelectItem value="KTM">KTM</SelectItem>
                    <SelectItem value="Suzuki">Suzuki</SelectItem>
                    <SelectItem value="Hero">Hero</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Model</label>
                <Input
                  value={formData.model}
                  onChange={(e) => setFormData({...formData, model: e.target.value})}
                  placeholder="Enter model name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Year</label>
                <Input
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({...formData, year: e.target.value})}
                  placeholder="2020"
                  min="2000"
                  max="2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Expected Price (₹)</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  placeholder="50000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mileage (km)</label>
                <Input
                  type="number"
                  value={formData.mileage}
                  onChange={(e) => setFormData({...formData, mileage: e.target.value})}
                  placeholder="15000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Fuel Type</label>
                <Select value={formData.fuelType} onValueChange={(value) => setFormData({...formData, fuelType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Petrol">Petrol</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="Electric">Electric</SelectItem>
                    <SelectItem value="CNG">CNG</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Engine Capacity (cc)</label>
                <Input
                  type="number"
                  value={formData.engineCapacity}
                  onChange={(e) => setFormData({...formData, engineCapacity: e.target.value})}
                  placeholder="150"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Condition</label>
                <Select value={formData.condition} onValueChange={(value) => setFormData({...formData, condition: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Very Good">Very Good</SelectItem>
                    <SelectItem value="Good">Good</SelectItem>
                    <SelectItem value="Fair">Fair</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="City, State"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Owner Type</label>
                <Select value={formData.ownerType} onValueChange={(value) => setFormData({...formData, ownerType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="First Owner">First Owner</SelectItem>
                    <SelectItem value="Second Owner">Second Owner</SelectItem>
                    <SelectItem value="Third Owner">Third Owner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe your bike's condition, features, and any additional information..."
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Upload Images</label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Drag and drop images here, or click to select
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload up to 10 images (Max 5MB each)
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                Submit Listing
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowSellForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Used Bikes Marketplace</h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Used Bikes</TabsTrigger>
            <TabsTrigger value="sell">Sell Your Bike</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-6">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">Available Used Bikes</h2>
                <div className="flex gap-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      <SelectItem value="Honda">Honda</SelectItem>
                      <SelectItem value="Bajaj">Bajaj</SelectItem>
                      <SelectItem value="TVS">TVS</SelectItem>
                      <SelectItem value="Yamaha">Yamaha</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by price" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="under-50k">Under ₹50K</SelectItem>
                      <SelectItem value="50k-1l">₹50K - ₹1L</SelectItem>
                      <SelectItem value="above-1l">Above ₹1L</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {usedBikes.map((bike) => (
                <UsedBikeCard key={bike.id} bike={bike} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sell" className="mt-6">
            <SellBikeForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UsedBikes;
