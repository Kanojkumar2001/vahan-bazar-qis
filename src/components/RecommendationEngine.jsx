import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Heart, 
  Fuel, 
  Zap, 
  TrendingUp,
  Sparkles,
  ArrowRight,
  Filter,
  RefreshCw
} from "lucide-react";
import { useApp } from '@/context/AppContext';

const RecommendationEngine = ({ vehicleId = null, className = "" }) => {
  const { vehicles, wishlist, toggleWishlist } = useApp();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recommendationType, setRecommendationType] = useState('similar');

  useEffect(() => {
    generateRecommendations();
  }, [vehicleId, recommendationType]);

  const generateRecommendations = () => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      let recommendedVehicles = [];
      
      if (vehicleId) {
        // Get recommendations based on current vehicle
        const currentVehicle = vehicles.find(v => v.id === vehicleId);
        if (currentVehicle) {
          recommendedVehicles = getSimilarVehicles(currentVehicle);
        }
      } else {
        // Get general recommendations based on user preferences
        recommendedVehicles = getGeneralRecommendations();
      }
      
      setRecommendations(recommendatedVehicles.slice(0, 6));
      setLoading(false);
    }, 1000);
  };

  const getSimilarVehicles = (currentVehicle) => {
    return vehicles
      .filter(v => v.id !== currentVehicle.id)
      .map(vehicle => {
        let score = 0;
        
        // Same brand gets higher score
        if (vehicle.brand === currentVehicle.brand) score += 30;
        
        // Same category gets higher score
        if (vehicle.category === currentVehicle.category) score += 25;
        
        // Similar price range gets higher score
        const priceDiff = Math.abs(vehicle.price - currentVehicle.price);
        const priceRange = Math.max(vehicle.price, currentVehicle.price) * 0.2;
        if (priceDiff <= priceRange) score += 20;
        
        // Same fuel type gets higher score
        if (vehicle.fuelType === currentVehicle.fuelType) score += 15;
        
        // Similar engine capacity gets higher score
        if (vehicle.engineCapacity && currentVehicle.engineCapacity) {
          const engineDiff = Math.abs(vehicle.engineCapacity - currentVehicle.engineCapacity);
          if (engineDiff <= 50) score += 10;
        }
        
        return { ...vehicle, recommendationScore: score };
      })
      .sort((a, b) => b.recommendationScore - a.recommendationScore);
  };

  const getGeneralRecommendations = () => {
    // Get popular vehicles (high rating + many reviews)
    const popularVehicles = vehicles
      .map(vehicle => ({
        ...vehicle,
        popularityScore: (vehicle.rating * 0.7) + (Math.min(vehicle.reviews / 1000, 1) * 0.3)
      }))
      .sort((a, b) => b.popularityScore - a.popularityScore);

    // Get trending vehicles (recent launches + good ratings)
    const trendingVehicles = vehicles
      .filter(v => v.isNew)
      .map(vehicle => ({
        ...vehicle,
        trendingScore: vehicle.rating + (vehicle.discount ? 0.5 : 0)
      }))
      .sort((a, b) => b.trendingScore - a.trendingScore);

    // Get value for money vehicles
    const valueVehicles = vehicles
      .map(vehicle => ({
        ...vehicle,
        valueScore: vehicle.rating / (vehicle.price / 100000) // rating per lakh
      }))
      .sort((a, b) => b.valueScore - a.valueScore);

    switch (recommendationType) {
      case 'popular':
        return popularVehicles;
      case 'trending':
        return trendingVehicles;
      case 'value':
        return valueVehicles;
      default:
        return popularVehicles;
    }
  };

  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${(price / 1000).toFixed(0)}K`;
  };

  const RecommendationCard = ({ vehicle, index }) => {
    const isInWishlist = wishlist.includes(vehicle.id);
    const recommendationReason = getRecommendationReason(vehicle, index);

    return (
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
        <div className="relative">
          <img 
            src={vehicle.image} 
            alt={vehicle.name}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <Badge className="bg-primary text-primary-foreground">
              <Sparkles className="w-3 h-3 mr-1" />
              #{index + 1} Pick
            </Badge>
            {vehicle.isNew && <Badge className="bg-accent text-accent-foreground">New Launch</Badge>}
            {vehicle.discount && (
              <Badge className="bg-destructive text-destructive-foreground">
                {vehicle.discount}% Off
              </Badge>
            )}
            {vehicle.fuelType === "Electric" && (
              <Badge className="bg-green-500 text-white">
                <Zap className="w-3 h-3 mr-1" />
                Electric
              </Badge>
            )}
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-3 right-3 bg-white/80 hover:bg-white transition-colors"
            onClick={() => toggleWishlist(vehicle.id)}
          >
            <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current text-red-500' : ''}`} />
          </Button>
        </div>

        <div className="p-5">
          <div className="mb-3">
            <div className="text-sm text-muted-foreground mb-1">{vehicle.brand}</div>
            <h3 className="font-semibold text-lg text-card-foreground mb-2">{vehicle.name}</h3>
            
            <div className="flex items-center gap-2 text-sm mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-medium">{vehicle.rating}</span>
              </div>
              <span className="text-muted-foreground">({vehicle.reviews} reviews)</span>
            </div>

            <div className="text-xs text-primary font-medium mb-2">
              {recommendationReason}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Fuel className="w-4 h-4" />
              <span>{vehicle.mileage} km/l</span>
            </div>
            {vehicle.engineCapacity && (
              <div>{vehicle.engineCapacity}cc</div>
            )}
            <div className="px-2 py-1 bg-muted rounded-md text-xs">
              {vehicle.fuelType}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-card-foreground">
                  {formatPrice(vehicle.price)}
                </span>
                {vehicle.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(vehicle.originalPrice)}
                  </span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">Ex-showroom</div>
            </div>
            
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const getRecommendationReason = (vehicle, index) => {
    if (vehicleId) {
      const currentVehicle = vehicles.find(v => v.id === vehicleId);
      if (vehicle.brand === currentVehicle.brand) {
        return "Same brand as your choice";
      }
      if (vehicle.category === currentVehicle.category) {
        return "Similar vehicle type";
      }
      if (vehicle.fuelType === currentVehicle.fuelType) {
        return "Same fuel type";
      }
      return "Similar specifications";
    }

    switch (recommendationType) {
      case 'popular':
        return "Popular choice";
      case 'trending':
        return "Trending now";
      case 'value':
        return "Great value";
      default:
        return "Recommended for you";
    }
  };

  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Finding recommendations...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold">
            {vehicleId ? 'Similar Vehicles' : 'Recommended for You'}
          </h2>
        </div>
        
        {!vehicleId && (
          <div className="flex gap-2">
            <Button 
              variant={recommendationType === 'similar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRecommendationType('similar')}
            >
              Similar
            </Button>
            <Button 
              variant={recommendationType === 'popular' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRecommendationType('popular')}
            >
              Popular
            </Button>
            <Button 
              variant={recommendationType === 'trending' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRecommendationType('trending')}
            >
              Trending
            </Button>
            <Button 
              variant={recommendationType === 'value' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRecommendationType('value')}
            >
              Value
            </Button>
          </div>
        )}
      </div>

      {recommendations.length === 0 ? (
        <Card className="p-12 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No recommendations available</h3>
          <p className="text-muted-foreground">
            We're working on finding the perfect vehicles for you
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((vehicle, index) => (
            <RecommendationCard key={vehicle.id} vehicle={vehicle} index={index} />
          ))}
        </div>
      )}

      <div className="text-center mt-6">
        <Button variant="outline">
          View All Recommendations
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default RecommendationEngine;
