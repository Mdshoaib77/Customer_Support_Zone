// // // import React from 'react';

// // // const Banner = ({ inProgressCount, resolvedCount }) => {
// // //   return (
// // //     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// // //       <div className="p-6 rounded-2xl text-white shadow-lg bg-gradient-to-r from-purple-500 to-indigo-500">
// // //         <h2 className="text-2xl font-semibold mb-2">In-Progress</h2>
// // //         <p className="text-6xl font-bold">{inProgressCount}</p>
// // //       </div>
// // //       <div className="p-6 rounded-2xl text-white shadow-lg bg-gradient-to-r from-green-400 to-teal-500">
// // //         <h2 className="text-2xl font-semibold mb-2">Resolved</h2>
// // //         <p className="text-6xl font-bold">{resolvedCount}</p>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Banner;

// // // import React from 'react';
// // // import vector1 from '../assets/vector1.png'; // Import your purple background image
// // // import vector2 from '../assets/vector2.png'; // Import your green background image

// // // const Banner = ({ inProgressCount, resolvedCount }) => {
// // //   return (
// // //     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// // //       {/* In-Progress Banner */}
// // //       <div 
// // //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// // //         style={{
// // //           backgroundImage: `url(${vector1}), linear-gradient(to right, #8b5cf6, #6366f1)`, // Purple gradient with vector1
// // //           backgroundSize: 'cover', // Cover the entire div
// // //           backgroundPosition: 'right bottom', // Adjust as needed
// // //           backgroundRepeat: 'no-repeat',
// // //         }}
// // //       >
// // //         <div className="relative z-10"> {/* Ensures text is above background image */}
// // //           <h2 className="text-2xl font-semibold mb-2">In-Progress</h2>
// // //           <p className="text-6xl font-bold">{inProgressCount}</p>
// // //         </div>
// // //       </div>

// // //       {/* Resolved Banner */}
// // //       <div 
// // //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// // //         style={{
// // //           backgroundImage: `url(${vector2}), linear-gradient(to right, #34d399, #10b981)`, // Green gradient with vector2
// // //           backgroundSize: 'cover', // Cover the entire div
// // //           backgroundPosition: 'right bottom', // Adjust as needed
// // //           backgroundRepeat: 'no-repeat',
// // //         }}
// // //       >
// // //         <div className="relative z-10">
// // //           <h2 className="text-2xl font-semibold mb-2">Resolved</h2>
// // //           <p className="text-6xl font-bold">{resolvedCount}</p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Banner;

// // import React from 'react';
// // import vector1 from '../assets/vector1.png'; // Import your purple background image
// // import vector2 from '../assets/vector2.png'; // Import your green background image

// // const Banner = ({ inProgressCount = 0, resolvedCount = 0 }) => {
// //   return (
// //     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// //       {/* In-Progress Banner */}
// //       <div 
// //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// //         style={{
// //           backgroundImage: `url(${vector1}), linear-gradient(to right, #8b5cf6, #6366f1)`, // Purple gradient with vector1
// //           backgroundSize: 'cover', // Cover the entire div
// //           backgroundPosition: 'right bottom', // Adjust as needed
// //           backgroundRepeat: 'no-repeat',
// //         }}
// //       >
// //         <div className="relative z-10"> {/* Ensures text is above background image */}
// //           <h2 className="text-2xl font-semibold mb-2">In-Progress</h2>
// //           <p className="text-6xl font-bold">{inProgressCount}</p>
// //         </div>
// //       </div>

// //       {/* Resolved Banner */}
// //       <div 
// //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// //         style={{
// //           backgroundImage: `url(${vector2}), linear-gradient(to right, #34d399, #10b981)`, // Green gradient with vector2
// //           backgroundSize: 'cover', // Cover the entire div
// //           backgroundPosition: 'right bottom', // Adjust as needed
// //           backgroundRepeat: 'no-repeat',
// //         }}
// //       >
// //         <div className="relative z-10">
// //           <h2 className="text-2xl font-semibold mb-2">Resolved</h2>
// //           <p className="text-6xl font-bold">{resolvedCount}</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Banner;

// // import React from 'react';
// // import vector1 from '../assets/vector1.png'; // Import your purple background image
// // import vector2 from '../assets/vector2.png'; // Import your green background image

// // const Banner = ({ inProgressCount, resolvedCount }) => {
// //   return (
// //     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
// //       {/* In-Progress Banner */}
// //       <div 
// //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// //         style={{
// //           backgroundImage: `url(${vector1}), linear-gradient(to right, #8b5cf6, #6366f1)`, // Purple gradient with vector1
// //           backgroundSize: 'cover', // Cover the entire div
// //           backgroundPosition: 'right bottom', // Adjust as needed
// //           backgroundRepeat: 'no-repeat',
// //         }}
// //       >
// //         <div className="relative z-10"> {/* Ensures text is above background image */}
// //           <h2 className="text-2xl font-semibold mb-2">In-Progress</h2>
// //           <p className="text-6xl font-bold">{inProgressCount}</p>
// //         </div>
// //       </div>

// //       {/* Resolved Banner */}
// //       <div 
// //         className="relative p-6 rounded-2xl text-white shadow-lg overflow-hidden"
// //         style={{
// //           backgroundImage: `url(${vector2}), linear-gradient(to right, #34d399, #10b981)`, // Green gradient with vector2
// //           backgroundSize: 'cover', // Cover the entire div
// //           backgroundPosition: 'right bottom', // Adjust as needed
// //           backgroundRepeat: 'no-repeat',
// //         }}
// //       >
// //         <div className="relative z-10">
// //           <h2 className="text-2xl font-semibold mb-2">Resolved</h2>
// //           <p className="text-6xl font-bold">{resolvedCount}</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Banner;


// import React from 'react';
// import vector1 from '../assets/vector1.png'; 
// import vector2 from '../assets/vector2.png';

// const Banner = ({ inProgressCount, resolvedCount }) => {
//   return (
//     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      
//       {/* In-Progress Banner */}
//       <div className="relative p-6 rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Gradient Background */}
//         <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500"></div>

//         {/* Vector Left */}
//         <img 
//           src={vector1} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-40"
//         />
//         {/* Vector Right */}
//         <img 
//           src={vector1} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-40"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">In-Progress</h2>
//           <p className="text-4xl font-bold">{inProgressCount}</p>
//         </div>
//       </div>

//       {/* Resolved Banner */}
//       <div className="relative p-6 rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Gradient Background */}
//         <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-600"></div>

//         {/* Vector Left */}
//         <img 
//           src={vector2} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-40"
//         />
//         {/* Vector Right */}
//         <img 
//           src={vector2} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-40"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">Resolved</h2>
//           <p className="text-4xl font-bold">{resolvedCount}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;


// import React from 'react';
// import vector1 from '../assets/vector1.png'; 
// import vector2 from '../assets/vector2.png';

// const Banner = ({ inProgressCount, resolvedCount }) => {
//   return (
//     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      
//       {/* In-Progress Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Solid Background */}
//         <div className="absolute inset-0" style={{ backgroundColor: "#422AD5" }}></div>

//         {/* Vector Left */}
//         <img 
//           src={vector1} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right */}
//         <img 
//           src={vector1} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">In-Progress</h2>
//           <p className="text-4xl font-bold">{inProgressCount}</p>
//         </div>
//       </div>

//       {/* Resolved Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Gradient Background */}
//         <div 
//           className="absolute inset-0" 
//           style={{ background: "linear-gradient(to right, #54CF68, #00827A)" }}
//         ></div>

//         {/* Vector Left */}
//         <img 
//           src={vector2} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right */}
//         <img 
//           src={vector2} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">Resolved</h2>
//           <p className="text-4xl font-bold">{resolvedCount}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;


// import React from 'react';
// import vector1 from '../assets/vector1.png'; 
// import vector2 from '../assets/vector2.png';

// const Banner = ({ inProgressCount, resolvedCount }) => {
//   return (
//     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      
//       {/* In-Progress Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Solid Background */}
//         <div className="absolute inset-0" style={{ backgroundColor: "#422AD5" }}></div>

//         {/* Vector Left */}
//         <img 
//           src={vector1} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right - flipped */}
//         <img 
//           src={vector1} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50 transform scale-x-[-1]"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">In-Progress</h2>
//           <p className="text-4xl font-bold">{inProgressCount}</p>
//         </div>
//       </div>

//       {/* Resolved Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Gradient Background */}
//         <div 
//           className="absolute inset-0" 
//           style={{ background: "linear-gradient(to right, #54CF68, #00827A)" }}
//         ></div>

//         {/* Vector Left */}
//         <img 
//           src={vector2} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right */}
//         <img 
//           src={vector2} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">Resolved</h2>
//           <p className="text-4xl font-bold">{resolvedCount}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;


// import React from 'react';
// import vector1 from '../assets/vector1.png'; 
// import vector2 from '../assets/vector2.png';

// const Banner = ({ inProgressCount, resolvedCount }) => {
//   return (
//     <div className="container mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      
//       {/* In-Progress Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Solid Background */}
//         <div className="absolute inset-0" style={{ backgroundColor: "#422AD5" }}></div>

//         {/* Vector Left */}
//         <img 
//           src={vector1} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right - flipped */}
//         <img 
//           src={vector1} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50 transform scale-x-[-1]"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">In-Progress</h2>
//           <p className="text-4xl font-bold">{inProgressCount}</p>
//         </div>
//       </div>

//       {/* Resolved Banner */}
//       <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
//         {/* Gradient Background */}
//         <div 
//           className="absolute inset-0" 
//           style={{ background: "linear-gradient(to right, #54CF68, #00827A)" }}
//         ></div>

//         {/* Vector Left */}
//         <img 
//           src={vector2} 
//           alt="vector-left" 
//           className="absolute left-0 top-0 h-full object-contain opacity-50"
//         />
//         {/* Vector Right - flipped */}
//         <img 
//           src={vector2} 
//           alt="vector-right" 
//           className="absolute right-0 top-0 h-full object-contain opacity-50 transform scale-x-[-1]"
//         />

//         {/* Text Content */}
//         <div className="relative z-10 text-center">
//           <h2 className="text-base font-medium mb-1">Resolved</h2>
//           <p className="text-4xl font-bold">{resolvedCount}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;


import React from 'react';
import vector1 from '../assets/vector1.png'; 

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
     <div className="container mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* In-Progress Banner */}
      <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
        {/* Solid Background */}
        <div className="absolute inset-0" style={{ backgroundColor: "#422AD5" }}></div>

        {/* Vector Left */}
        <img 
          src={vector1} 
          alt="vector-left" 
          className="absolute left-0 top-0 h-full object-contain opacity-50"
        />
        {/* Vector Right - flipped */}
        <img 
          src={vector1} 
          alt="vector-right" 
          className="absolute right-0 top-0 h-full object-contain opacity-50 transform scale-x-[-1]"
        />

        {/* Text Content */}
        <div className="relative z-10 text-center">
          <h2 className="text-base font-medium mb-1">In-Progress</h2>
          <p className="text-4xl font-bold">{inProgressCount}</p>
        </div>
      </div>

      {/* Resolved Banner */}
      <div className="relative rounded-md text-white shadow-lg overflow-hidden h-40 flex flex-col justify-center items-center">
        {/* Gradient Background */}
        <div 
          className="absolute inset-0" 
          style={{ background: "linear-gradient(to right, #54CF68, #00827A)" }}
        ></div>

        {/* Vector Left */}
        <img 
          src={vector1} 
          alt="vector-left" 
          className="absolute left-0 top-0 h-full object-contain opacity-50"
        />
        {/* Vector Right - flipped */}
        <img 
          src={vector1} 
          alt="vector-right" 
          className="absolute right-0 top-0 h-full object-contain opacity-50 transform scale-x-[-1]"
        />

        {/* Text Content */}
        <div className="relative z-10 text-center">
          <h2 className="text-base font-medium mb-1">Resolved</h2>
          <p className="text-4xl font-bold">{resolvedCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
