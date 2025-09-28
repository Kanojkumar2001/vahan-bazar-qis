import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  BellOff, 
  TrendingDown, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Mail,
  Phone,
  ArrowLeft,
  Plus,
  Trash2,
  Edit
} from "lucide-react";
import { useApp } from '@/context/AppContext';

const PriceAlerts = ({ onBack }) => {
  const { vehicles } = useApp();
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      vehicleId: "1",
      vehicleName: "Pulsar NS200",
      brand: "Bajaj",
      currentPrice: 125000,
      targetPrice: 100000,
      alertType: "price_drop",
      status: "active",
      createdDate: "2024-01-10",
      lastChecked: "2024-01-15",
      notifications: {
        email: true,
        sms: false,
        push: true
      }
    },
    {
      id: 2,
      vehicleId: "2",
      vehicleName: "Ather 450X",
      brand: "Ather",
      currentPrice: 150000,
      targetPrice: 130000,
      alertType: "price_drop",
      status: "active",
      createdDate: "2024-01-12",
      lastChecked: "2024-01-15",
      notifications: {
        email: true,
        sms: true,
        push: false
      }
    },
    {
      id: 3,
      vehicleId: "5",
      vehicleName: "Kawasaki Ninja 300",
      brand: "Kawasaki",
      currentPrice: 320000,
      targetPrice: 300000,
      alertType: "price_drop",
      status: "triggered",
      createdDate: "2024-01-05",
      lastChecked: "2024-01-15",
      notifications: {
        email: true,
        sms: false,
        push: true
      }
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    vehicleId: '',
    targetPrice: '',
    alertType: 'price_drop',
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  });

  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${(price / 1000).toFixed(0)}K`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'triggered': return 'bg-blue-500';
      case 'paused': return 'bg-yellow-500';
      case 'expired': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'triggered': return 'Triggered';
      case 'paused': return 'Paused';
      case 'expired': return 'Expired';
      default: return 'Unknown';
    }
  };

  const handleCreateAlert = (e) => {
    e.preventDefault();
    const vehicle = vehicles.find(v => v.id === newAlert.vehicleId);
    if (!vehicle) return;

    const alert = {
      id: alerts.length + 1,
      vehicleId: newAlert.vehicleId,
      vehicleName: vehicle.name,
      brand: vehicle.brand,
      currentPrice: vehicle.price,
      targetPrice: parseInt(newAlert.targetPrice),
      alertType: newAlert.alertType,
      status: 'active',
      createdDate: new Date().toISOString().split('T')[0],
      lastChecked: new Date().toISOString().split('T')[0],
      notifications: newAlert.notifications
    };

    setAlerts([alert, ...alerts]);
    setNewAlert({
      vehicleId: '',
      targetPrice: '',
      alertType: 'price_drop',
      notifications: {
        email: true,
        sms: false,
        push: true
      }
    });
    setShowCreateForm(false);
  };

  const handleDeleteAlert = (alertId) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const handleToggleAlert = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'paused' : 'active' }
        : alert
    ));
  };

  const AlertCard = ({ alert }) => {
    const vehicle = vehicles.find(v => v.id === alert.vehicleId);
    const priceDifference = alert.currentPrice - alert.targetPrice;
    const percentageChange = ((priceDifference / alert.currentPrice) * 100).toFixed(1);

    return (
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={vehicle?.image || '/placeholder-vehicle.jpg'} 
              alt={alert.vehicleName}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-semibold text-lg">{alert.vehicleName}</h3>
              <p className="text-muted-foreground">{alert.brand}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={`${getStatusColor(alert.status)} text-white`}>
                  {getStatusText(alert.status)}
                </Badge>
                {alert.status === 'triggered' && (
                  <Badge variant="secondary" className="text-green-600">
                    <Bell className="w-3 h-3 mr-1" />
                    Alert Sent
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleToggleAlert(alert.id)}
            >
              {alert.status === 'active' ? <BellOff className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleDeleteAlert(alert.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Current Price</div>
            <div className="text-lg font-semibold">{formatPrice(alert.currentPrice)}</div>
          </div>
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Target Price</div>
            <div className="text-lg font-semibold text-primary">{formatPrice(alert.targetPrice)}</div>
          </div>
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Savings</div>
            <div className="text-lg font-semibold text-green-600">
              {formatPrice(priceDifference)} ({percentageChange}%)
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Created: {new Date(alert.createdDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Last checked: {new Date(alert.lastChecked).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {alert.notifications.email && <Mail className="w-4 h-4" />}
            {alert.notifications.sms && <Phone className="w-4 h-4" />}
            {alert.notifications.push && <Bell className="w-4 h-4" />}
          </div>
        </div>
      </Card>
    );
  };

  const CreateAlertForm = () => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Create Price Alert</h3>
        <Button variant="ghost" size="sm" onClick={() => setShowCreateForm(false)}>
          Cancel
        </Button>
      </div>

      <form onSubmit={handleCreateAlert} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Select Vehicle</label>
          <Select value={newAlert.vehicleId} onValueChange={(value) => setNewAlert({...newAlert, vehicleId: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a vehicle" />
            </SelectTrigger>
            <SelectContent>
              {vehicles.map((vehicle) => (
                <SelectItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.brand} {vehicle.name} - {formatPrice(vehicle.price)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Target Price (₹)</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="number"
              value={newAlert.targetPrice}
              onChange={(e) => setNewAlert({...newAlert, targetPrice: e.target.value})}
              className="pl-10"
              placeholder="Enter target price"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Alert Type</label>
          <Select value={newAlert.alertType} onValueChange={(value) => setNewAlert({...newAlert, alertType: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select alert type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price_drop">Price Drop</SelectItem>
              <SelectItem value="price_increase">Price Increase</SelectItem>
              <SelectItem value="any_change">Any Price Change</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Notification Preferences</label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="email"
                checked={newAlert.notifications.email}
                onChange={(e) => setNewAlert({
                  ...newAlert,
                  notifications: {...newAlert.notifications, email: e.target.checked}
                })}
              />
              <label htmlFor="email" className="text-sm">Email notifications</label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="sms"
                checked={newAlert.notifications.sms}
                onChange={(e) => setNewAlert({
                  ...newAlert,
                  notifications: {...newAlert.notifications, sms: e.target.checked}
                })}
              />
              <label htmlFor="sms" className="text-sm">SMS notifications</label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="push"
                checked={newAlert.notifications.push}
                onChange={(e) => setNewAlert({
                  ...newAlert,
                  notifications: {...newAlert.notifications, push: e.target.checked}
                })}
              />
              <label htmlFor="push" className="text-sm">Push notifications</label>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" className="flex-1">
            Create Alert
          </Button>
          <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );

  const activeAlerts = alerts.filter(alert => alert.status === 'active').length;
  const triggeredAlerts = alerts.filter(alert => alert.status === 'triggered').length;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Price Alerts</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-primary mb-2">{alerts.length}</div>
            <div className="text-sm text-muted-foreground">Total Alerts</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">{activeAlerts}</div>
            <div className="text-sm text-muted-foreground">Active Alerts</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">{triggeredAlerts}</div>
            <div className="text-sm text-muted-foreground">Triggered Alerts</div>
          </Card>
        </div>

        {/* Create Alert Button */}
        <div className="mb-6">
          <Button onClick={() => setShowCreateForm(true)} className="w-full md:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Create New Alert
          </Button>
        </div>

        {/* Create Alert Form */}
        {showCreateForm && <CreateAlertForm />}

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <Card className="p-12 text-center">
              <Bell className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No price alerts yet</h3>
              <p className="text-muted-foreground mb-6">
                Create alerts to get notified when vehicle prices change
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Alert
              </Button>
            </Card>
          ) : (
            alerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))
          )}
        </div>

        {/* Help Text */}
        <Card className="p-6 mt-8 bg-muted/50">
          <h3 className="font-semibold mb-2">How Price Alerts Work</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• We monitor vehicle prices daily and notify you when they change</li>
            <li>• You can set alerts for price drops, increases, or any changes</li>
            <li>• Choose your preferred notification methods (email, SMS, push)</li>
            <li>• Alerts are automatically paused when triggered and can be reactivated</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default PriceAlerts;
