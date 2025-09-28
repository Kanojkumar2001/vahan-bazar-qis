import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Fuel, Calculator, MapPin, Calendar } from "lucide-react";

const FuelCostCalculator = ({ vehicleMileage = 50, vehicleFuelType = "Petrol", className = "" }) => {
  const [monthlyKm, setMonthlyKm] = useState(1000);
  const [fuelPrice, setFuelPrice] = useState(100); // ₹100 per liter
  const [fuelType, setFuelType] = useState(vehicleFuelType);
  const [monthlyFuelCost, setMonthlyFuelCost] = useState(0);
  const [yearlyFuelCost, setYearlyFuelCost] = useState(0);
  const [fuelEfficiency, setFuelEfficiency] = useState(vehicleMileage);

  useEffect(() => {
    setFuelType(vehicleFuelType);
    setFuelEfficiency(vehicleMileage);
  }, [vehicleFuelType, vehicleMileage]);

  useEffect(() => {
    calculateFuelCost();
  }, [monthlyKm, fuelPrice, fuelEfficiency]);

  const calculateFuelCost = () => {
    if (monthlyKm && fuelPrice && fuelEfficiency) {
      const monthlyFuelRequired = monthlyKm / fuelEfficiency;
      const monthlyCost = monthlyFuelRequired * fuelPrice;
      const yearlyCost = monthlyCost * 12;
      
      setMonthlyFuelCost(Math.round(monthlyCost));
      setYearlyFuelCost(Math.round(yearlyCost));
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getFuelPriceSuggestions = () => {
    const prices = {
      "Petrol": 100,
      "Diesel": 95,
      "Electric": 8, // per kWh
      "CNG": 70
    };
    return prices[fuelType] || 100;
  };

  const getFuelUnit = () => {
    return fuelType === "Electric" ? "kWh" : "Liters";
  };

  const getFuelEfficiencyUnit = () => {
    return fuelType === "Electric" ? "km/kWh" : "km/liter";
  };

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-6">
        <Fuel className="w-6 h-6 text-primary" />
        <h3 className="text-xl font-semibold text-card-foreground">Fuel Cost Calculator</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Fuel Type
            </label>
            <Select value={fuelType} onValueChange={(value) => {
              setFuelType(value);
              setFuelPrice(getFuelPriceSuggestions());
            }}>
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
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Vehicle Mileage ({getFuelEfficiencyUnit()})
            </label>
            <div className="relative">
              <Calculator className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={fuelEfficiency}
                onChange={(e) => setFuelEfficiency(Number(e.target.value))}
                className="pl-10"
                placeholder="Enter mileage"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Monthly Distance (km)
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={monthlyKm}
                onChange={(e) => setMonthlyKm(Number(e.target.value))}
                className="pl-10"
                placeholder="Enter monthly km"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Fuel Price (₹ per {fuelType === "Electric" ? "kWh" : "liter"})
            </label>
            <div className="relative">
              <Fuel className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                value={fuelPrice}
                onChange={(e) => setFuelPrice(Number(e.target.value))}
                className="pl-10"
                placeholder="Enter fuel price"
              />
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-4">
          <div className="bg-gradient-primary rounded-lg p-4 text-center">
            <div className="text-primary-foreground/80 text-sm mb-1">Monthly Fuel Cost</div>
            <div className="text-2xl font-bold text-primary-foreground">
              {formatCurrency(monthlyFuelCost)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary rounded-lg p-4 text-center">
              <div className="text-secondary-foreground/80 text-sm mb-1">Monthly Fuel Required</div>
              <div className="text-lg font-semibold text-secondary-foreground">
                {(monthlyKm / fuelEfficiency).toFixed(1)} {getFuelUnit()}
              </div>
            </div>

            <div className="bg-secondary rounded-lg p-4 text-center">
              <div className="text-secondary-foreground/80 text-sm mb-1">Yearly Fuel Cost</div>
              <div className="text-lg font-semibold text-secondary-foreground">
                {formatCurrency(yearlyFuelCost)}
              </div>
            </div>
          </div>

          <div className="bg-accent/10 border border-accent rounded-lg p-4">
            <div className="text-accent text-sm mb-2 font-medium">Cost Breakdown</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Daily Cost:</span>
                <span className="font-medium">{formatCurrency(monthlyFuelCost / 30)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cost per km:</span>
                <span className="font-medium">₹{(monthlyFuelCost / monthlyKm).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fuel efficiency:</span>
                <span className="font-medium">{fuelEfficiency} {getFuelEfficiencyUnit()}</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            * Fuel prices and mileage may vary based on driving conditions and vehicle maintenance
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FuelCostCalculator;
