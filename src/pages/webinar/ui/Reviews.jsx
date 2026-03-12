// // import React from "react";
// // import { Star, Quote } from "lucide-react";

// // const reviews = [
// //   {
// //     name: "Nithya Sri A",
// //     role: "Student",
// //     content: "The most valuable takeaway from this master class was gaining practical insights and a clearer understanding of how to apply the concepts effectively in real-world situations.",
// //     rating: 5,
// //     initials: "NS"
// //   },
// //   {
// //     name: "SALMAN P S",
// //     role: "Developer",
// //     content: "Thank you for teach this course it's very useful to me.",
// //     rating: 5,
// //     initials: "SP"
// //   },
// //   {
// //     name: "Shaalini J",
// //     role: "Student",
// //     content: "It was a wonderful session, host made entire secession very engaged without getting bored. I learned about basic in more detail. Looking forward to next two days.",
// //     rating: 5,
// //     initials: "SJ"
// //   },
// //   {
// //     name: "Azhagupandi M",
// //     role: "Student",
// //     content: "Your teaching is very clear and sweet.",
// //     rating: 5,
// //     initials: "AM"
// //   }
// // ];

// // export default function Reviews() {
// //   return (
// //     <section className="px-4 sm:px-6 py-16 bg-gradient-to-b from-white to-purple-50/30">
// //       <div className="mx-auto max-w-7xl">
        
// //         {/* Section Header */}
// //         <div className="text-center mb-12">
// //           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
// //             What Our Students Say
// //           </h2>
// //           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
// //             Real feedback from learners who attended the masterclass
// //           </p>
// //         </div>

// //         {/* Reviews Grid with Vertical Alternating Cards */}
// //         <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-6 md:gap-8">
// //           {reviews.map((review, index) => (
// //             <div
// //               key={index}
// //               className={`group relative w-full md:w-[calc(50%-1rem)] transform transition-all duration-300 ${
// //                 index % 2 === 0 ? 'md:translate-y-0' : 'md:translate-y-12'
// //               }`}
// //             >
// //               {/* Main Card */}
// //               <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 overflow-hidden h-full">
                
// //                 {/* Decorative Elements */}
// //                 <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-50 to-pink-50 rounded-bl-full"></div>
// //                 <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-50 to-pink-50 rounded-tr-full"></div>
                
// //                 {/* Quote Icon */}
// //                 <div className="absolute top-6 right-6 text-purple-100">
// //                   <Quote className="h-12 w-12" />
// //                 </div>

// //                 {/* Content - Vertical Stack */}
// //                 <div className="relative flex flex-col h-full">
// //                   {/* Rating Stars */}
// //                   <div className="flex gap-1 mb-4">
// //                     {[...Array(review.rating)].map((_, i) => (
// //                       <Star
// //                         key={i}
// //                         className="h-5 w-5 fill-yellow-400 text-yellow-400"
// //                       />
// //                     ))}
// //                   </div>

// //                   {/* Review Text - Grows vertically */}
// //                   <div className="flex-1">
// //                     <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
// //                       "{review.content}"
// //                     </p>
// //                   </div>

// //                   {/* Reviewer Info - Always at bottom */}
// //                   <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100">
// //                     {/* Avatar with Initials */}
// //                     <div className="relative">
// //                       <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
// //                         {review.initials}
// //                       </div>
// //                       <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
// //                     </div>
                    
// //                     <div>
// //                       <h4 className="font-bold text-gray-900 text-lg">
// //                         {review.name}
// //                       </h4>
// //                       <p className="text-sm text-gray-500">
// //                         {review.role}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Bottom CTA */}
// //         <div className="text-center mt-16">
// //           <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md">
// //             <div className="flex -space-x-2">
// //               {[1, 2, 3, 4].map((i) => (
// //                 <div
// //                   key={i}
// //                   className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-white"
// //                 ></div>
// //               ))}
// //             </div>
// //             <span className="text-sm text-gray-600">
// //               <span className="font-bold text-gray-900">500+</span> students already joined
// //             </span>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// import React from "react";
// import { Star, Quote } from "lucide-react";

// const reviews = [
//   {
//     name: "Nithya Sri A",
//     role: "Student",
//     content: "The most valuable takeaway from this master class was gaining practical insights and a clearer understanding of how to apply the concepts effectively in real-world situations.",
//     rating: 5,
//     initials: "NS"
//   },
//   {
//     name: "SALMAN P S",
//     role: "Developer",
//     content: "Thank you for teach this course it's very useful to me.",
//     rating: 5,
//     initials: "SP"
//   },
//   {
//     name: "Shaalini J",
//     role: "Student",
//     content: "It was a wonderful session, host made entire secession very engaged without getting bored. I learned about basic in more detail. Looking forward to next two days.",
//     rating: 5,
//     initials: "SJ"
//   },
//   {
//     name: "Azhagupandi M",
//     role: "Student",
//     content: "Your teaching is very clear and sweet.",
//     rating: 5,
//     initials: "AM"
//   }
// ];

// export default function Reviews() {
//   return (
//     <section className="px-4 sm:px-6 py-16 bg-gradient-to-b from-white to-purple-50/30">
//       <div className="mx-auto max-w-7xl">
        
//         {/* Section Header - Updated heading */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
//             Previous Attendees Says
//           </h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Real feedback from learners who attended the masterclass
//           </p>
//         </div>

//         {/* Reviews Grid */}
//         <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-8 md:gap-10">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className={`group relative w-full md:w-[380px] transform transition-all duration-300 ${
//                 index % 2 === 0 ? 'md:translate-y-0' : 'md:translate-y-12'
//               }`}
//             >
//               {/* Main Card - Height auto based on content */}
//               <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 overflow-hidden h-fit flex flex-col">
                
//                 {/* Decorative Elements */}
//                 <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-50 to-pink-50 rounded-bl-full"></div>
//                 <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-50 to-pink-50 rounded-tr-full"></div>
                
//                 {/* Quote Icon */}
//                 <div className="absolute top-6 right-6 text-purple-100">
//                   <Quote className="h-16 w-16 opacity-60" />
//                 </div>

//                 {/* Content - Vertical Stack */}
//                 <div className="relative flex flex-col">
//                   {/* Rating Stars */}
//                   <div className="flex gap-1.5 mb-6">
//                     {[...Array(review.rating)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className="h-6 w-6 fill-yellow-400 text-yellow-400"
//                       />
//                     ))}
//                   </div>

//                   {/* Review Text - No flex-1, natural height */}
//                   <div>
//                     <p className="text-gray-700 leading-relaxed text-base mb-8 relative z-10">
//                       "{review.content}"
//                     </p>
//                   </div>

//                   {/* Reviewer Info */}
//                   <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
//                     {/* Avatar */}
//                     <div className="relative">
//                       <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-2xl shadow-md">
//                         {review.initials}
//                       </div>
//                       <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
//                     </div>
                    
//                     <div>
//                       <h4 className="font-bold text-gray-900 text-xl">
//                         {review.name}
//                       </h4>
//                       <p className="text-base text-gray-500">
//                         {review.role}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Removed Bottom CTA with 50+ students */}
//       </div>
//     </section>
//   );
// }


import React from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Nithya Sri A",
    role: "Student",
    content: "The most valuable takeaway from this master class was gaining practical insights and a clearer understanding of how to apply the concepts effectively in real-world situations.",
    rating: 5,
    initials: "NS"
  },
  {
    name: "SALMAN P S",
    role: "Developer",
    content: "Thank you for teach this course it's very useful to me.",
    rating: 5,
    initials: "SP"
  },
  {
    name: "Shaalini J",
    role: "Student",
    content: "It was a wonderful session, host made entire secession very engaged without getting bored. I learned about basic in more detail. Looking forward to next two days.",
    rating: 5,
    initials: "SJ"
  },
  {
    name: "Azhagupandi M",
    role: "Student",
    content: "Your teaching is very clear and sweet.",
    rating: 5,
    initials: "AM"
  }
];

export default function Reviews() {
  return (
    <section className="px-4 sm:px-6 py-16 bg-gradient-to-b from-white to-purple-50/30">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header - Updated heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Previous Attendees Says
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real feedback from learners who attended the masterclass
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-8 md:gap-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`group relative w-full md:w-[380px] transform transition-all duration-300 ${
                index % 2 === 0 ? 'md:translate-y-0' : 'md:translate-y-24'
              }`}
            >
              {/* Main Card - Height auto based on content */}
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 overflow-hidden h-fit flex flex-col">
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-50 to-pink-50 rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-50 to-pink-50 rounded-tr-full"></div>
                
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-purple-100">
                  <Quote className="h-16 w-16 opacity-60" />
                </div>

                {/* Content - Vertical Stack */}
                <div className="relative flex flex-col">
                  {/* Rating Stars */}
                  <div className="flex gap-1.5 mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-6 w-6 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Review Text - No flex-1, natural height */}
                  <div>
                    <p className="text-gray-700 leading-relaxed text-base mb-8 relative z-10">
                      "{review.content}"
                    </p>
                  </div>

                  {/* Reviewer Info */}
                  <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
                    {/* Avatar */}
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-2xl shadow-md">
                        {review.initials}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-gray-900 text-xl">
                        {review.name}
                      </h4>
                      <p className="text-base text-gray-500">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Removed Bottom CTA with 50+ students */}
      </div>
    </section>
  );
}