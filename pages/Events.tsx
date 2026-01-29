
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Trophy, CheckCircle2, Info, Users, Loader2, User } from 'lucide-react';
import { supabase } from '../supabase';
import { Event, EventCategory } from '../types';
import { EVENTS } from '../constants';

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [filter, setFilter] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  const fallbackImage = 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=800';

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase.from('events').select('*');
        if (data && data.length > 0) {
          setEvents(data);
        } else {
          setEvents(EVENTS);
        }
      } catch (err) {
        console.error('Error fetching events:', err);
        setEvents(EVENTS);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const filteredEvents = filter === 'All' 
    ? events 
    : events.filter(e => e.category === filter);

  const categories = ['All', ...Object.values(EventCategory)];

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A]">
      <Loader2 className="animate-spin text-gold" size={48} />
    </div>
  );

  return (
    <div className="py-24 bg-[#0A0A0A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold font-cinzel text-sm tracking-[0.3em] uppercase mb-4">Choose Your Battlefield</h2>
          <h3 className="text-5xl font-cinzel font-bold mb-4">Symposium Events</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-10"></div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
                  filter === cat 
                    ? 'bg-gold text-black border-gold glow-gold' 
                    : 'bg-white/5 text-gray-400 border-white/10 hover:border-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20 text-gray-500 font-cinzel">No events are currently available.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map(event => (
              <div key={event.id} className="group bg-[#111] rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:border-gold/50 transition-all duration-300 shadow-xl">
                <div className="relative h-48 overflow-hidden bg-black/40">
                  <img 
                    src={event.image || fallbackImage} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = fallbackImage;
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-gold text-black px-3 py-1 text-xs font-bold rounded-full shadow-lg">₹{event.fee}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <h4 className="text-2xl font-cinzel font-bold text-white mb-3 group-hover:text-gold transition-colors uppercase tracking-wider">{event.title}</h4>
                  <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-gray-300"><Clock size={16} className="text-gold" /><span>{event.timing}</span></div>
                    <div className="flex items-center gap-3 text-sm text-gray-300"><Trophy size={16} className="text-gold" /><span className="font-semibold text-white">{event.prize}</span></div>
                    <div className="flex items-center gap-3 text-sm text-gray-300"><Users size={16} className="text-gold" /><span className="font-semibold text-white">Team Size: {event.maxMembers}</span></div>
                  </div>

                  {event.coordinators && event.coordinators.length > 0 && (
                    <div className="mb-6 pt-4 border-t border-white/5">
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><User size={10} className="text-gold"/> Coordinators</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {event.coordinators.map((c, i) => (
                          <span key={i} className="text-[11px] text-gray-400 font-medium">
                            {c.name} {c.phone && <span className="text-gold/40">({c.phone})</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link to={`/register?eventId=${event.id}`} className="w-full bg-white/5 border border-gold/30 hover:bg-gold hover:text-black text-gold py-3 rounded-lg font-bold transition-all text-center uppercase tracking-widest text-xs">Register Now</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
