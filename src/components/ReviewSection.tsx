import React from 'react';
import { Star, MessageSquare, ThumbsUp, User } from 'lucide-react';
import { Review } from '../types';
import { cn } from '../lib/utils';

interface ReviewSectionProps {
  productId: string;
}

const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'm1',
    userId: 'u1',
    userName: 'Ahmed Khan',
    rating: 5,
    comment: 'The quality of this case is exceptional. Reached Lahore in just 2 days. Highly recommended!',
    createdAt: '2024-05-10T10:00:00Z'
  },
  {
    id: 'r2',
    productId: 'm1',
    userId: 'u2',
    userName: 'Sana Malik',
    rating: 4,
    comment: 'Good fit for my iPhone 14. Transparent look is great.',
    createdAt: '2024-05-11T12:30:00Z'
  }
];

export default function ReviewSection({ productId }: ReviewSectionProps) {
  const [reviews, setReviews] = React.useState<Review[]>(MOCK_REVIEWS);
  const [newReview, setNewReview] = React.useState({ rating: 5, comment: '' });

  const averageRating = reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.comment.trim()) return;
    
    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      productId,
      userId: 'temp',
      userName: 'Guest User',
      rating: newReview.rating,
      comment: newReview.comment,
      createdAt: new Date().toISOString()
    };
    
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className="mt-20 border-t border-white/5 pt-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
        <div>
          <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Customer <span className="text-brand-primary">Reviews</span></h2>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-5 h-5", i < Math.floor(averageRating) ? "fill-brand-primary text-brand-primary" : "text-slate-700")} />
                ))}
             </div>
             <span className="text-xl font-bold">{averageRating.toFixed(1)}</span>
             <span className="text-slate-500 text-sm">| {reviews.length} total reviews</span>
          </div>
        </div>
        
        <button 
          onClick={() => document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-6 py-3 bg-slate-900 border border-white/10 rounded-xl font-bold text-sm hover:bg-slate-800"
        >
          Write a Review
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-8">
          {reviews.map((review) => (
            <div key={review.id} className="p-6 bg-slate-900/30 border border-white/5 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                    <User className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{review.userName}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest">Verified Purchase</div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("w-3 h-3", i < review.rating ? "fill-brand-primary text-brand-primary" : "text-slate-700")} />
                  ))}
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">{review.comment}</p>
              <div className="flex items-center gap-6 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                <button className="flex items-center gap-1 hover:text-brand-primary transition-colors">
                  <ThumbsUp className="w-3 h-3" /> Helpful
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Form Side */}
        <div className="lg:col-span-1">
          <div id="review-form" className="glass-card p-6 sticky top-24">
            <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-primary">Post your experience</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-3">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: num })}
                      className={cn(
                        "w-10 h-10 rounded-xl border flex items-center justify-center transition-all",
                        newReview.rating >= num 
                          ? "bg-brand-primary/10 border-brand-primary text-brand-primary" 
                          : "bg-slate-950 border-white/5 text-slate-700"
                      )}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-2">Comment</label>
                <textarea
                  required
                  rows={4}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Tell others about this accessory..."
                  className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-sm focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-brand-primary text-black font-black rounded-xl text-sm uppercase tracking-tighter"
              >
                SUBMIT REVIEW
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
