import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin,
  Phone,
  Clock,
  Star,
  Navigation,
  Calendar,
  User,
  Mail,
  ArrowLeft,
  Search,
  Filter
} from "lucide-react";

const ShowroomsDirectory = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('directory');
  const [selectedShowroom, setSelectedShowroom] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');

  // Sample showrooms data
  const showrooms = [
    {
      id: "sr1",
      name: "Honda Two Wheelers",
      brand: "Honda",
      address: "123 MG Road, Bandra West, Mumbai - 400050",
      city: "Mumbai",
      state: "Maharashtra",
      phone: "+91 98765 43210",
      email: "mumbai@honda2wheeler.com",
      timings: "9:00 AM - 8:00 PM",
      rating: 4.5,
      reviews: 124,
      distance: "2.5 km",
      services: ["Sales", "Service", "Test Rides", "Spare Parts"],
      vehicles: ["Activa 6G", "Dio 125", "Shine 125", "CB350RS"],
      coordinates: { lat: 19.0544, lng: 72.8406 }
    },
    {
      id: "sr2",
      name: "Bajaj Auto Showroom",
      brand: "Bajaj",
      address: "456 Park Street, Kolkata - 700016",
      city: "Kolkata",
      state: "West Bengal",
      phone: "+91 98765 43211",
      email: "kolkata@bajajauto.com",
      timings: "10:00 AM - 7:00 PM",
      rating: 4.3,
      reviews: 89,
      distance: "1.8 km",
      services: ["Sales", "Service", "Test Rides", "Insurance"],
      vehicles: ["Pulsar 150", "Pulsar NS200", "Avenger 160", "Chetak Electric"],
      coordinates: { lat: 22.5726, lng: 88.3639 }
    },
    {
      id: "sr3",
      name: "TVS Motor Company",
      brand: "TVS",
      address: "789 Brigade Road, Bangalore - 560001",
      city: "Bangalore",
      state: "Karnataka",
      phone: "+91 98765 43212",
      email: "bangalore@tvsmotor.com",
      timings: "9:30 AM - 8:30 PM",
      rating: 4.6,
      reviews: 156,
      distance: "3.2 km",
      services: ["Sales", "Service", "Test Rides", "Spare Parts", "Insurance"],
      vehicles: ["Apache RTR 160", "Jupiter 125", "NTORQ 125", "iQube Electric"],
      coordinates: { lat: 12.9716, lng: 77.5946 }
    },
    {
      id: "sr4",
      name: "Yamaha Motors India",
      brand: "Yamaha",
      address: "321 Connaught Place, New Delhi - 110001",
      city: "Delhi",
      state: "Delhi",
      phone: "+91 98765 43213",
      email: "delhi@yamaha-motor.com",
      timings: "10:00 AM - 7:00 PM",
      rating: 4.4,
      reviews: 98,
      distance: "4.1 km",
      services: ["Sales", "Service", "Test Rides"],
      vehicles: ["FZ-S V3", "R15 V4", "Ray ZR 125", "Fascino 125"],
      coordinates: { lat: 28.6139, lng: 77.2090 }
    },
    {
      id: "sr5",
      name: "Royal Enfield Store",
      brand: "Royal Enfield",
      address: "654 Commercial Street, Chennai - 600001",
      city: "Chennai",
      state: "Tamil Nadu",
      phone: "+91 98765 43214",
      email: "chennai@royalenfield.com",
      timings: "9:00 AM - 8:00 PM",
      rating: 4.7,
      reviews: 203,
      distance: "2.8 km",
      services: ["Sales", "Service", "Test Rides", "Customization"],
      vehicles: ["Classic 350", "Bullet 350", "Hunter 350", "Meteor 350"],
      coordinates: { lat: 13.0827, lng: 80.2707 }
    },
    {
      id: "sr6",
      name: "KTM Showroom",
      brand: "KTM",
      address: "987 Koregaon Park, Pune - 411001",
      city: "Pune",
      state: "Maharashtra",
      phone: "+91 98765 43215",
      email: "pune@ktm.com",
      timings: "10:00 AM - 7:00 PM",
      rating: 4.5,
      reviews: 76,
      distance: "1.5 km",
      services: ["Sales", "Service", "Test Rides", "Racing Gear"],
      vehicles: ["Duke 390", "RC 200", "Duke 200", "Adventure 390"],
      coordinates: { lat: 18.5204, lng: 73.8567 }
    }
  ];

  const ShowroomCard = ({ showroom }) => (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedShowroom(showroom)}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold mb-1">{showroom.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="w-4 h-4" />
              <span>{showroom.address}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Navigation className="w-4 h-4" />
              <span>{showroom.distance} away</span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="font-medium">{showroom.rating}</span>
            </div>
            <div className="text-sm text-muted-foreground">({showroom.reviews} reviews)</div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-muted-foreground" />
            <span>{showroom.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{showroom.timings}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm font-medium mb-2">Available Vehicles:</div>
          <div className="flex flex-wrap gap-1">
            {showroom.vehicles.slice(0, 3).map((vehicle, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {vehicle}
              </Badge>
            ))}
            {showroom.vehicles.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{showroom.vehicles.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Phone className="w-4 h-4 mr-2" />
            Call
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Navigation className="w-4 h-4 mr-2" />
            Directions
          </Button>
        </div>
      </div>
    </Card>
  );

  const TestRideBookingForm = ({ showroom }) => {
    const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      preferredVehicle: '',
      preferredDate: '',
      preferredTime: '',
      message: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Test ride booking submitted:', formData);
      alert('Test ride booking request submitted successfully!');
    };

    return (
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Book Test Ride - {showroom.name}</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="pl-10"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="pl-10"
                  placeholder="Enter phone number"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="pl-10"
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Vehicle</label>
              <Select value={formData.preferredVehicle} onValueChange={(value) => setFormData({...formData, preferredVehicle: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {showroom.vehicles.map((vehicle, index) => (
                    <SelectItem key={index} value={vehicle}>{vehicle}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Time</label>
              <Select value={formData.preferredTime} onValueChange={(value) => setFormData({...formData, preferredTime: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                  <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                  <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                  <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                  <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                  <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                  <SelectItem value="5:00 PM">5:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Additional Message (Optional)</label>
            <Textarea
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Any specific requirements or questions..."
              rows={3}
            />
          </div>

          <div className="flex gap-4">
            <Button type="submit" className="flex-1">
              Book Test Ride
            </Button>
            <Button type="button" variant="outline" onClick={() => setSelectedShowroom(null)}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    );
  };

  const filteredShowrooms = showrooms.filter(showroom => {
    const matchesLocation = !searchLocation || 
      showroom.city.toLowerCase().includes(searchLocation.toLowerCase()) ||
      showroom.address.toLowerCase().includes(searchLocation.toLowerCase());
    
    const matchesBrand = selectedBrand === 'all' || showroom.brand === selectedBrand;
    
    return matchesLocation && matchesBrand;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Showrooms & Test Rides</h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="directory">Showroom Directory</TabsTrigger>
            <TabsTrigger value="booking">Book Test Ride</TabsTrigger>
          </TabsList>

          <TabsContent value="directory" className="mt-6">
            <div className="mb-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      placeholder="Search by city or address..."
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by brand" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    <SelectItem value="Honda">Honda</SelectItem>
                    <SelectItem value="Bajaj">Bajaj</SelectItem>
                    <SelectItem value="TVS">TVS</SelectItem>
                    <SelectItem value="Yamaha">Yamaha</SelectItem>
                    <SelectItem value="Royal Enfield">Royal Enfield</SelectItem>
                    <SelectItem value="KTM">KTM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShowrooms.map((showroom) => (
                <ShowroomCard key={showroom.id} showroom={showroom} />
              ))}
            </div>

            {filteredShowrooms.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏪</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No showrooms found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or location
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="booking" className="mt-6">
            {selectedShowroom ? (
              <TestRideBookingForm showroom={selectedShowroom} />
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏍️</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Select a Showroom</h3>
                <p className="text-muted-foreground mb-6">
                  Choose a showroom from the directory to book your test ride
                </p>
                <Button onClick={() => setActiveTab('directory')}>
                  Browse Showrooms
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ShowroomsDirectory;
