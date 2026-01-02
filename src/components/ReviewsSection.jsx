import { useState } from 'react';
import { Star, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    id: '1',
    author: 'John D.',
    rating: 5,
    date: '2 days ago',
    comment: 'Best haircut I\'ve had in Dallas! Mike really knows his craft. The attention to detail is outstanding.',
    service: 'Signature Haircut',
    likes: 12,
    verified: true
  },
  {
    id: '2',
    author: 'Marcus T.',
    rating: 5,
    date: '1 week ago',
    comment: 'Carlos gave me an amazing fade. The shop has a great vibe and everyone is professional.',
    service: 'Haircut & Beard Combo',
    likes: 8,
    verified: true
  },
  {
    id: '3',
    author: 'Robert K.',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The hot towel shave is incredible. James took his time and made sure everything was perfect.',
    service: 'Hot Towel Shave',
    likes: 15,
    verified: true
  },
  {
    id: '4',
    author: 'Alex M.',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Great experience! David listened to exactly what I wanted and delivered. Will definitely be back.',
    service: 'Signature Haircut',
    likes: 6,
    verified: false
  },
  {
    id: '5',
    author: 'Chris P.',
    rating: 4,
    date: '1 month ago',
    comment: 'Solid barbershop with skilled barbers. Easy online booking made scheduling a breeze.',
    service: 'Beard Trim & Shape',
    likes: 4,
    verified: true
  },
  {
    id: '6',
    author: 'Steven L.',
    rating: 5,
    date: '1 month ago',
    comment: 'Brought my son here for his first real haircut. Patient and professional service. Highly recommend!',
    service: 'Kids Haircut',
    likes: 10,
    verified: true
  }
];

export function ReviewsSection() {
  const [likedReviews, setLikedReviews] = useState([]);
  const [filterRating, setFilterRating] = useState('all');

  const toggleLike = (reviewId) => {
    setLikedReviews(prev => {
      if (prev.includes(reviewId)) {
        return prev.filter(id => id !== reviewId);
      }
      return [...prev, reviewId];
    });
  };

  const filteredReviews = reviews.filter(review => {
    if (filterRating === 'all') return true;
    return review.rating === parseInt(filterRating);
  });

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section className="py-16 bg-white" id="reviews">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl mb-4 text-amber-950">What Our Clients Say</h2>
          <p className="text-amber-800 max-w-2xl mx-auto mb-6">
            Read reviews from our satisfied customers
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-center">
              <div className="text-4xl text-amber-900">{averageRating}</div>
              <div className="flex justify-center my-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-sm text-amber-700">Based on {reviews.length} reviews</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-sm text-amber-700">Filter:</span>
            {['all', '5', '4'].map(rating => (
              <button
                key={rating}
                onClick={() => setFilterRating(rating)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  filterRating === rating 
                    ? 'bg-amber-700 hover:bg-amber-800 text-white' 
                    : 'border border-amber-300 text-amber-900 hover:bg-amber-50'
                }`}
              >
                {rating === 'all' ? 'All' : `${rating} Stars`}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="border border-amber-200 rounded-lg bg-white hover:shadow-lg transition-shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-amber-900">{review.author}</p>
                    {review.verified && (
                      <span className="text-xs border border-green-600 text-green-700 px-2 py-0.5 rounded-md">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-amber-600">{review.date}</p>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-4 h-4 ${star <= review.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm mb-3 text-amber-900">{review.comment}</p>
              <p className="text-xs text-amber-600 mb-4">Service: {review.service}</p>
              <button
                onClick={() => toggleLike(review.id)}
                className={`w-full px-3 py-2 rounded-md transition-colors flex items-center justify-center ${
                  likedReviews.includes(review.id) 
                    ? 'text-amber-700 hover:bg-amber-50' 
                    : 'text-amber-600 hover:bg-amber-50'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 mr-2 ${likedReviews.includes(review.id) ? 'fill-amber-700' : ''}`} />
                Helpful ({review.likes + (likedReviews.includes(review.id) ? 1 : 0)})
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
