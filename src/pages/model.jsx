import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

function TestimonialCard({ testimonial }) {
  const [expanded, setExpanded] = useState(false);
  const maxLength = 150; // Character limit before truncation

  // Check if quote needs truncation
  const needsTruncation = testimonial.quote.length > maxLength;
  
  // Get truncated text
  const truncatedText = needsTruncation 
    ? testimonial.quote.substring(0, maxLength) + '...'
    : testimonial.quote;

  return (
    <div style={{height:"300px"}} className="relative bg-red-500 shadow-sm rounded-2xl p-8 transition-all duration-500">
      {/* Quote */}
      <div>
        <p className="text-gray-900 text-sm leading-relaxed mb-4 font-medium italic">
          {expanded ? testimonial.quote : truncatedText}
        </p>
        
        {/* Read More Button */}
        {needsTruncation && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-300 mb-4 inline-flex items-center gap-1"
          >
            {expanded ? 'Read Less' : 'Read More'}
            <ChevronRight 
              size={14} 
              className={`transform transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`}
            />
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-6 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      {/* Author Info */}
      <div className="space-y-1 flex gap-3 items-center">
        <div style={{width:'100px', height:'100px'}} className='rounded-full bg-red-400 flex justify-center items-center overflow-hidden'>
          <img 
            className='object-cover w-full h-full' 
            src="https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D" 
            alt={testimonial.name} 
          />
        </div>
        <div>
          <p className="font-bold text-white text-lg">{testimonial.name}</p>
          <p className="text-emerald-400 font-semibold text-sm">{testimonial.position}</p>
          <p className="text-slate-400 text-sm">{testimonial.company}</p>
        </div>
      </div>

      {/* Floating Icon */}
      <div className="absolute bottom-12 right-6 text-emerald-500 group-hover:text-emerald-500/60 transition-colors duration-500">
        <ChevronRight size={25} />
      </div>
    </div>
  );
}


import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

function TestimonialCard({ testimonial }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{height:"300px"}} className="relative bg-red-500 shadow-sm rounded-2xl p-8 transition-all duration-500">
      {/* Quote */}
      <div className="relative">
        <p className={`text-gray-900 text-sm leading-relaxed mb-4 font-medium italic ${!expanded ? 'line-clamp-3' : ''}`}>
          "{testimonial.quote}"
        </p>
        
        {/* Read More Button - Only show if content is long */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold transition-colors duration-300 mb-4 inline-flex items-center gap-1"
        >
          {expanded ? (
            <>
              Show Less
              <ChevronDown size={14} />
            </>
          ) : (
            <>
              Read More
              <ChevronRight size={14} />
            </>
          )}
        </button>
      </div>

      {/* Rest of your component remains the same */}
      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-6 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      <div className="space-y-1 flex gap-3 items-center">
        <div style={{width:'100px', height:'100px'}} className='rounded-full bg-red-400 flex justify-center items-center overflow-hidden'>
          <img 
            className='object-cover w-full h-full' 
            src="https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D" 
            alt={testimonial.name} 
          />
        </div>
        <div>
          <p className="font-bold text-white text-lg">{testimonial.name}</p>
          <p className="text-emerald-400 font-semibold text-sm">{testimonial.position}</p>
          <p className="text-slate-400 text-sm">{testimonial.company}</p>
        </div>
      </div>

      <div className="absolute bottom-12 right-6 text-emerald-500 group-hover:text-emerald-500/60 transition-colors duration-500">
        <ChevronRight size={25} />
      </div>
    </div>
  );
}