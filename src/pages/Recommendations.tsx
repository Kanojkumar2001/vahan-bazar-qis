import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import RecommendationEngine from '../components/RecommendationEngine';

const Recommendations = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Vehicle Recommendations</h1>
        </div>

        <RecommendationEngine />
      </div>
    </div>
  );
};

export default Recommendations;
