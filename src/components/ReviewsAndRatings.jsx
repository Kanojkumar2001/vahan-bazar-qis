import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  MessageCircle, 
  User, 
  Calendar,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const ReviewsAndRatings = ({ vehicleId, vehicleName }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: "Rajesh Kumar",
      rating: 5,
      date: "2024-01-15",
      title: "Excellent bike for daily commute",
      review: "I've been using this bike for 6 months now. The performance is outstanding, fuel efficiency is great, and the build quality is solid. Highly recommended for city riding.",
      verified: true,
      helpful: 12,
      images: [],
      pros: ["Great fuel efficiency", "Smooth ride", "Reliable performance"],
      cons: ["Small storage space"]
    },
    {
      id: 2,
      user: "Priya Sharma",
      rating: 4,
      date: "2024-01-10",
      title: "Good value for money",
      review: "Overall a good bike. The engine is smooth and the design is attractive. Service network is good too. Only downside is the seat comfort on long rides.",
      verified: true,
      helpful: 8,
      images: [],
      pros: ["Value for money", "Good design", "Smooth engine"],
      cons: ["Seat comfort could be better"]
    },
    {
      id: 3,
      user: "Amit Singh",
      rating: 5,
      date: "2024-01-05",
      title: "Perfect for beginners",
      review: "This was my first bike and I couldn't have made a better choice. Easy to handle, good mileage, and the after-sales service is excellent.",
      verified: false,
      helpful: 15,
      images: [],
      pros: ["Beginner friendly", "Easy handling", "Good mileage"],
      cons: []
    },
    {
      id: 4,
      user: "Sneha Patel",
      rating: 3,
      date: "2023-12-28",
      title: "Average performance",
      review: "The bike is okay but nothing exceptional. The build quality is decent but I expected better performance for the price. Service is average.",
      verified: true,
      helpful: 5,
      images: [],
      pros: ["Decent build quality"],
      cons: ["Average performance", "Service could be better", "Pricey"]
    },
    {
      id: 5,
      user: "Vikram Reddy",
      rating: 4,
      date: "2023-12-20",
      title: "Reliable and efficient",
      review: "Been using this bike for over a year now. Very reliable, never had any major issues. Fuel efficiency is as advertised. Good for daily use.",
      verified: true,
      helpful: 9,
      images: [],
      pros: ["Reliable", "Good fuel efficiency", "No major issues"],
      cons: ["Could be more powerful"]
    }
  ]);

  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    review: '',
    pros: '',
    cons: ''
  });

  const [showReviewForm, setShowReviewForm] = useState(false);

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
  }));

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const review = {
      id: reviews.length + 1,
      user: "Current User",
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      title: newReview.title,
      review: newReview.review,
      verified: false,
      helpful: 0,
      images: [],
      pros: newReview.pros ? newReview.pros.split(',').map(p => p.trim()).filter(p => p) : [],
      cons: newReview.cons ? newReview.cons.split(',').map(c => c.trim()).filter(c => c) : []
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, title: '', review: '', pros: '', cons: '' });
    setShowReviewForm(false);
  };

  const StarRating = ({ rating, interactive = false, onRatingChange }) => {
    const [hoverRating, setHoverRating] = useState(0);
    
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            className={`w-5 h-5 ${
              interactive ? 'cursor-pointer' : 'cursor-default'
            }`}
            onClick={interactive ? () => onRatingChange(star) : undefined}
            onMouseEnter={interactive ? () => setHoverRating(star) : undefined}
            onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
          >
            <Star
              className={`w-5 h-5 ${
                star <= (hoverRating || rating)
                  ? 'fill-accent text-accent'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const ReviewCard = ({ review }) => (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium">{review.user}</span>
              {review.verified && (
                <Badge variant="secondary" className="text-xs">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <StarRating rating={review.rating} />
              <span>•</span>
              <span>{new Date(review.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="text-right text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <ThumbsUp className="w-4 h-4" />
            <span>{review.helpful}</span>
          </div>
          <div>Helpful</div>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold text-lg mb-2">{review.title}</h4>
        <p className="text-muted-foreground leading-relaxed">{review.review}</p>
      </div>

      {(review.pros.length > 0 || review.cons.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {review.pros.length > 0 && (
            <div>
              <div className="text-sm font-medium text-green-600 mb-2">Pros</div>
              <ul className="space-y-1">
                {review.pros.map((pro, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {review.cons.length > 0 && (
            <div>
              <div className="text-sm font-medium text-red-600 mb-2">Cons</div>
              <ul className="space-y-1">
                {review.cons.map((con, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <ThumbsUp className="w-4 h-4 mr-2" />
          Helpful
        </Button>
        <Button variant="outline" size="sm">
          <MessageCircle className="w-4 h-4 mr-2" />
          Reply
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {averageRating.toFixed(1)}
            </div>
            <StarRating rating={Math.round(averageRating)} />
            <div className="text-sm text-muted-foreground mt-2">
              Based on {reviews.length} reviews
            </div>
          </div>
          
          <div className="space-y-2">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm">{rating}</span>
                  <Star className="w-4 h-4 fill-accent text-accent" />
                </div>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Write Review Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Customer Reviews</h3>
        <Button onClick={() => setShowReviewForm(true)}>
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Write Your Review</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowReviewForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <StarRating 
                rating={newReview.rating} 
                interactive={true}
                onRatingChange={(rating) => setNewReview({...newReview, rating})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Review Title</label>
              <Input
                value={newReview.title}
                onChange={(e) => setNewReview({...newReview, title: e.target.value})}
                placeholder="Summarize your experience"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Your Review</label>
              <Textarea
                value={newReview.review}
                onChange={(e) => setNewReview({...newReview, review: e.target.value})}
                placeholder="Share your experience with this vehicle..."
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Pros (comma separated)</label>
                <Input
                  value={newReview.pros}
                  onChange={(e) => setNewReview({...newReview, pros: e.target.value})}
                  placeholder="Great fuel efficiency, Smooth ride..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Cons (comma separated)</label>
                <Input
                  value={newReview.cons}
                  onChange={(e) => setNewReview({...newReview, cons: e.target.value})}
                  placeholder="Small storage space, Pricey..."
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                Submit Review
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Load More Reviews */}
      <div className="text-center">
        <Button variant="outline">
          Load More Reviews
        </Button>
      </div>
    </div>
  );
};

export default ReviewsAndRatings;
