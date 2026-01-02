import { useState, useEffect } from 'react';
import { Star, Heart, Calendar, RefreshCw } from 'lucide-react';
import api from '../api';

export function StaffSection({ onBookBarber, toggleFavorite, isFavorite }) {
  const [barbers, setBarbers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  // Fetch barbers from API
  const fetchBarbers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.barber.getAllBarbers({ Page: 1, Size: 100 });
      
      // Handle different response structures
      let barbersList = [];
      
      if (Array.isArray(response)) {
        // Direct array response
        barbersList = response;
      } else if (response?.data) {
        // Wrapped in data property
        barbersList = Array.isArray(response.data) ? response.data : (response.data?.items || []);
      } else if (response?.items) {
        // Has items property
        barbersList = response.items;
      } else if (response?.result) {
        // Has result property
        barbersList = Array.isArray(response.result) ? response.result : (response.result?.items || []);
      } else {
        // Try to find any array property
        const arrayKeys = Object.keys(response || {}).filter(key => Array.isArray(response[key]));
        if (arrayKeys.length > 0) {
          barbersList = response[arrayKeys[0]];
        }
      }
      
      console.log('StaffSection - Barbers API Response:', response);
      console.log('StaffSection - Extracted Barbers List:', barbersList);
      console.log('StaffSection - Barbers Count:', barbersList.length);
      
      // Transform API data to match component format
      const transformedBarbers = barbersList.map((b, index) => {
        // Check if imageUrl exists and is not null/empty/undefined
        const defaultImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop';
        const hasImageUrl = b.imageUrl && 
                           b.imageUrl !== null && 
                           b.imageUrl !== undefined && 
                           b.imageUrl.trim() !== '' &&
                           b.imageUrl !== 'null' &&
                           b.imageUrl !== 'undefined';
        const barberImage = hasImageUrl ? b.imageUrl : defaultImage;
        
        if (import.meta.env.DEV && b.imageUrl) {
          console.log(`Barber ${b.firstName} ${b.lastName} - imageUrl:`, b.imageUrl, 'hasImageUrl:', hasImageUrl);
        }
        
        return {
          id: b.id || b.barberId || `barber-${index}-${Date.now()}`,
          name: `${b.firstName || ''} ${b.lastName || ''}`.trim() || 'Unknown Barber',
          specialty: b.description || 'Professional Barber',
          rating: b.rating || 4.5,
          reviews: 0, // API doesn't provide reviews count
          image: barberImage,
          imageUrl: b.imageUrl, // Store original imageUrl for error handling
          experience: b.age ? `${b.age} years` : 'Experienced',
          available: true // Default to available
        };
      });
      
      console.log('StaffSection - Transformed Barbers:', transformedBarbers);
      setBarbers(transformedBarbers);
    } catch (err) {
      console.error('Error fetching barbers:', err);
      const errorMessage = err.message || 'Failed to load barbers. Please try again.';
      const errorDetails = err.status ? ` (Status: ${err.status})` : '';
      setError(`${errorMessage}${errorDetails}. Make sure the API server is running on http://localhost:5232`);
      setBarbers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBarbers();
  }, []);

  const filteredBarbers = showOnlyAvailable 
    ? barbers.filter(b => b.available)
    : barbers;

  return (
    <section className="py-16 bg-amber-50" id="staff">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl mb-4 text-amber-950">Meet Our Team</h2>
          <p className="text-amber-800 max-w-2xl mx-auto">
            Our experienced barbers are dedicated to delivering exceptional service
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={fetchBarbers}
              disabled={loading}
              className="px-3 py-1 text-sm border border-amber-300 text-amber-900 rounded hover:bg-amber-50 flex items-center gap-1 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
          {loading && <p className="text-sm text-amber-700 mt-2">Loading barbers...</p>}
          {error && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md max-w-md mx-auto">
              <p className="text-sm text-red-700 font-medium">Error: {error}</p>
              <p className="text-xs text-red-600 mt-1">Check browser console for details.</p>
            </div>
          )}
          {!loading && !error && barbers.length === 0 && (
            <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-md max-w-md mx-auto">
              <p className="text-sm text-amber-700">No barbers found in database.</p>
              <p className="text-xs text-amber-600 mt-1">Add barbers in the Admin Panel.</p>
            </div>
          )}
        </div>

        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
            className={`px-4 py-2 rounded-md transition-colors flex items-center ${
              showOnlyAvailable 
                ? 'bg-amber-700 hover:bg-amber-800 text-white' 
                : 'border border-amber-300 text-amber-900 hover:bg-amber-50'
            }`}
          >
            <Calendar className="w-4 h-4 mr-2" />
            {showOnlyAvailable ? 'Showing Available' : 'Show Available Only'}
          </button>
        </div>
        
        {loading && barbers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-amber-700">Loading barbers...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBarbers.map((barber) => (
            <div key={barber.id} className="border border-amber-200 rounded-lg bg-white hover:shadow-lg transition-shadow p-6">
              <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
                <img 
                  src={barber.image}
                  alt={barber.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // If image fails to load, use default image
                    if (e.target.src !== 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop') {
                      e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop';
                    }
                  }}
                />
                {barber.available ? (
                  <span className="absolute top-2 right-2 px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-md">
                    Available
                  </span>
                ) : (
                  <span className="absolute top-2 right-2 px-2 py-1 bg-gray-500 hover:bg-gray-600 text-white text-xs rounded-md">
                    Busy
                  </span>
                )}
                <button
                  onClick={() => toggleFavorite(barber.id, 'barber')}
                  className="absolute top-2 left-2 p-2 bg-white/80 hover:bg-white text-amber-700 rounded-md transition-colors"
                >
                  <Heart 
                    className={`w-5 h-5 ${isFavorite(barber.id, 'barber') ? 'fill-amber-600 text-amber-600' : ''}`}
                  />
                </button>
              </div>
              <h3 className="text-xl mb-1 text-amber-950">{barber.name}</h3>
              <p className="text-sm text-amber-700 mb-2">{barber.specialty}</p>
              <p className="text-xs text-amber-600 mb-3">{barber.experience} experience</p>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="text-sm text-amber-900">{barber.rating} ({barber.reviews} reviews)</span>
              </div>
              <button 
                onClick={() => onBookBarber(null, barber.id)}
                className={`w-full px-4 py-2 rounded-md transition-colors ${
                  barber.available 
                    ? 'bg-amber-700 hover:bg-amber-800 text-white' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!barber.available}
              >
                {barber.available ? 'Book Now' : 'Not Available'}
              </button>
            </div>
          ))}
          </div>
        )}
      </div>
    </section>
  );
}
