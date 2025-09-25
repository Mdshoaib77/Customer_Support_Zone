// // // // // // // import React from 'react';

// // // // // // // const priorityColors = {
// // // // // // //   HIGH: 'bg-red-500',
// // // // // // //   MEDIUM: 'bg-yellow-500',
// // // // // // //   LOW: 'bg-green-500',
// // // // // // // };

// // // // // // // const TicketCard = ({ ticket, onClick }) => {
// // // // // // //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// // // // // // //   const statusMap = {
// // // // // // //     'open': 'Open',
// // // // // // //     'in-progress': 'In-Progress',
// // // // // // //     'resolved': 'Resolved',
// // // // // // //   };
// // // // // // //   const statusClassMap = {
// // // // // // //     'open': 'bg-blue-100 text-blue-800',
// // // // // // //     'in-progress': 'bg-yellow-100 text-yellow-800',
// // // // // // //     'resolved': 'bg-green-100 text-green-800',
// // // // // // //   };

// // // // // // //   const statusText = statusMap[ticket.status] || ticket.status;
// // // // // // //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// // // // // // //   return (
// // // // // // //     <div 
// // // // // // //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// // // // // // //       onClick={() => onClick(ticket)}
// // // // // // //     >
// // // // // // //       <div className="flex justify-between items-start mb-2">
// // // // // // //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// // // // // // //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// // // // // // //           {statusText}
// // // // // // //         </span>
// // // // // // //       </div>
// // // // // // //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// // // // // // //       <div className="flex justify-between items-end text-sm text-gray-500">
// // // // // // //         <div className="flex items-center space-x-2">
// // // // // // //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>{ticket.priority} PRIORITY</span>
// // // // // // //           <span>{ticket.customer}</span>
// // // // // // //           <span>•</span>
// // // // // // //           <span>{ticket.createdAt}</span>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default TicketCard;

// // // // // // import React from 'react';

// // // // // // const priorityColors = {
// // // // // //   HIGH: 'bg-red-500',
// // // // // //   MEDIUM: 'bg-yellow-500',
// // // // // //   LOW: 'bg-green-500',
// // // // // // };

// // // // // // const TicketCard = ({ ticket, onClick }) => {
// // // // // //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// // // // // //   const statusMap = {
// // // // // //     'open': 'Open',
// // // // // //     'in-progress': 'In-Progress',
// // // // // //     'resolved': 'Resolved',
// // // // // //   };
// // // // // //   const statusClassMap = {
// // // // // //     'open': 'bg-blue-100 text-blue-800',
// // // // // //     'in-progress': 'bg-yellow-100 text-yellow-800',
// // // // // //     'resolved': 'bg-green-100 text-green-800',
// // // // // //   };

// // // // // //   const statusText = statusMap[ticket.status] || ticket.status;
// // // // // //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// // // // // //   return (
// // // // // //     <div 
// // // // // //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// // // // // //       onClick={() => onClick(ticket)}
// // // // // //     >
// // // // // //       <div className="flex justify-between items-start mb-2">
// // // // // //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// // // // // //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// // // // // //           {statusText}
// // // // // //         </span>
// // // // // //       </div>
// // // // // //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// // // // // //       <div className="flex justify-between items-end text-sm text-gray-500">
// // // // // //         <div className="flex items-center space-x-2">
// // // // // //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>{ticket.priority} PRIORITY</span>
// // // // // //           <span>{ticket.customer}</span>
// // // // // //           <span>•</span>
// // // // // //           <span>{ticket.createdAt}</span>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default TicketCard;

// // // // // import React from 'react';

// // // // // const priorityColors = {
// // // // //   HIGH: 'bg-red-500',
// // // // //   MEDIUM: 'bg-yellow-500',
// // // // //   LOW: 'bg-green-500',
// // // // // };

// // // // // const TicketCard = ({ ticket, onClick }) => {
// // // // //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// // // // //   const statusMap = {
// // // // //     'open': 'Open',
// // // // //     'in-progress': 'In-Progress',
// // // // //     'resolved': 'Resolved',
// // // // //   };
// // // // //   const statusClassMap = {
// // // // //     'open': 'bg-blue-100 text-blue-800',
// // // // //     'in-progress': 'bg-yellow-100 text-yellow-800',
// // // // //     'resolved': 'bg-green-100 text-green-800',
// // // // //   };

// // // // //   const statusText = statusMap[ticket.status] || ticket.status;
// // // // //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// // // // //   return (
// // // // //     <div 
// // // // //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// // // // //       onClick={() => onClick(ticket)}
// // // // //     >
// // // // //       <div className="flex justify-between items-start mb-2">
// // // // //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// // // // //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// // // // //           {statusText}
// // // // //         </span>
// // // // //       </div>
// // // // //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// // // // //       <div className="flex justify-between items-end text-sm text-gray-500">
// // // // //         <div className="flex items-center space-x-2">
// // // // //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>{ticket.priority} PRIORITY</span>
// // // // //           <span>{ticket.customer}</span>
// // // // //           <span>•</span>
// // // // //           <span>{ticket.createdAt}</span>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default TicketCard;


// // // // import React from 'react';

// // // // const priorityColors = {
// // // //   HIGH: 'bg-red-500',
// // // //   MEDIUM: 'bg-yellow-500',
// // // //   LOW: 'bg-green-500',
// // // // };

// // // // const TicketCard = ({ ticket, onClick }) => {
// // // //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// // // //   const statusMap = {
// // // //     'open': 'Open',
// // // //     'in-progress': 'In-Progress',
// // // //     'resolved': 'Resolved',
// // // //   };
// // // //   const statusClassMap = {
// // // //     'open': 'bg-blue-100 text-blue-800',
// // // //     'in-progress': 'bg-yellow-100 text-yellow-800',
// // // //     'resolved': 'bg-green-100 text-green-800',
// // // //   };

// // // //   const statusText = statusMap[ticket.status] || ticket.status;
// // // //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// // // //   return (
// // // //     <div 
// // // //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// // // //       onClick={() => onClick(ticket)}
// // // //     >
// // // //       <div className="flex justify-between items-start mb-2">
// // // //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// // // //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// // // //           {statusText}
// // // //         </span>
// // // //       </div>
// // // //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// // // //       <div className="flex justify-between items-end text-sm text-gray-500">
// // // //         <div className="flex items-center space-x-2">
// // // //           {/* এখানে id এবং priority একসাথে দেখানো হচ্ছে */}
// // // //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>
// // // //             #{ticket.id} {ticket.priority} PRIORITY
// // // //           </span>
// // // //           <span>{ticket.customer}</span>
// // // //           <span>•</span>
// // // //           <span>{ticket.createdAt}</span>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default TicketCard;

// // // import React from 'react';

// // // const priorityColors = {
// // //   HIGH: 'bg-red-500',
// // //   MEDIUM: 'bg-yellow-500',
// // //   LOW: 'bg-green-500',
// // // };

// // // const TicketCard = ({ ticket, onClick }) => {
// // //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// // //   const statusMap = {
// // //     'open': 'Open',
// // //     'in-progress': 'In-Progress',
// // //     'resolved': 'Resolved',
// // //   };
// // //   const statusClassMap = {
// // //     'open': 'bg-blue-100 text-blue-800',
// // //     'in-progress': 'bg-yellow-100 text-yellow-800',
// // //     'resolved': 'bg-green-100 text-green-800',
// // //   };

// // //   const statusText = statusMap[ticket.status] || ticket.status;
// // //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// // //   return (
// // //     <div 
// // //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// // //       onClick={() => onClick(ticket)}
// // //     >
// // //       <div className="flex justify-between items-start mb-2">
// // //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// // //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// // //           {statusText}
// // //         </span>
// // //       </div>
// // //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// // //       {/* এখানে নতুন পরিবর্তন */}
// // //       <div className="mb-2">
// // //         <p className="text-sm font-medium text-gray-500">#{ticket.id}</p>
// // //       </div>

// // //       <div className="flex justify-between items-end text-sm text-gray-500">
// // //         <div className="flex items-center space-x-2">
// // //           {/* এখানে শুধুমাত্র priority লেবেল দেখানো হচ্ছে */}
// // //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>
// // //             {ticket.priority} PRIORITY
// // //           </span>
// // //           <span>{ticket.customer}</span>
// // //           <span>•</span>
// // //           <span>{ticket.createdAt}</span>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default TicketCard;


// // import React from 'react';

// // const priorityColors = {
// //   HIGH: 'bg-red-500',
// //   MEDIUM: 'bg-yellow-500',
// //   LOW: 'bg-green-500',
// // };

// // const TicketCard = ({ ticket, onClick }) => {
// //   const priorityClass = priorityColors[ticket.priority.toUpperCase()] || 'bg-gray-400';

// //   const statusMap = {
// //     'open': 'Open',
// //     'in-progress': 'In-Progress',
// //     'resolved': 'Resolved',
// //   };
// //   const statusClassMap = {
// //     'open': 'bg-blue-100 text-blue-800',
// //     'in-progress': 'bg-yellow-100 text-yellow-800',
// //     'resolved': 'bg-green-100 text-green-800',
// //   };

// //   const statusText = statusMap[ticket.status] || ticket.status;
// //   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

// //   return (
// //     <div 
// //       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
// //       onClick={() => onClick(ticket)}
// //     >
// //       <div className="flex justify-between items-start mb-2">
// //         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
// //         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
// //           {statusText}
// //         </span>
// //       </div>
// //       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
// //       <div className="flex justify-between items-end text-sm text-gray-500">
// //         <div className="flex items-center space-x-2">
// //           {/* এখানে id এবং priority আলাদাভাবে কিন্তু একই লাইনে দেখানো হচ্ছে */}
// //           <span className="text-gray-600 text-sm font-semibold">#{ticket.id}</span>
// //           <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityClass}`}>
// //             {ticket.priority} PRIORITY
// //           </span>
// //           <span>{ticket.customer}</span>
// //           <span>•</span>
// //           <span>{ticket.createdAt}</span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default TicketCard;


// import React from 'react';

// // New object for text colors
// const priorityTextColors = {
//   HIGH: 'text-red-500',
//   MEDIUM: 'text-yellow-500',
//   LOW: 'text-green-500',
// };

// const TicketCard = ({ ticket, onClick }) => {
//   // Use the new object to get the text color class
//   const priorityColorClass = priorityTextColors[ticket.priority.toUpperCase()] || 'text-gray-400';

//   const statusMap = {
//     'open': 'Open',
//     'in-progress': 'In-Progress',
//     'resolved': 'Resolved',
//   };
//   const statusClassMap = {
//     'open': 'bg-blue-100 text-blue-800',
//     'in-progress': 'bg-yellow-100 text-yellow-800',
//     'resolved': 'bg-green-100 text-green-800',
//   };

//   const statusText = statusMap[ticket.status] || ticket.status;
//   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

//   return (
//     <div 
//       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
//       onClick={() => onClick(ticket)}
//     >
//       <div className="flex justify-between items-start mb-2">
//         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
//         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusClass}`}>
//           {statusText}
//         </span>
//       </div>
//       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
//       <div className="flex justify-between items-end text-sm text-gray-500">
//         <div className="flex items-center space-x-2">
//           <span className="text-gray-600 text-sm font-semibold">#{ticket.id}</span>
          
//           {/* এখানে PRIORITY টেক্সট এক লাইনে এবং রঙের পরিবর্তন */}
//           <span className={`text-xs font-bold ${priorityColorClass}`}>
//             {ticket.priority} PRIORITY
//           </span>
          
//           <span>{ticket.customer}</span>
//           <span>•</span>
//           <span>{ticket.createdAt}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TicketCard;

// import React from 'react';

// const priorityTextColors = {
//   HIGH: 'text-red-500',
//   MEDIUM: 'text-yellow-500',
//   LOW: 'text-green-500',
// };

// const TicketCard = ({ ticket, onClick }) => {
//   const priorityColorClass = priorityTextColors[ticket.priority.toUpperCase()] || 'text-gray-400';

//   const statusMap = {
//     'open': 'Open',
//     'in-progress': 'In-Progress',
//     'resolved': 'Resolved',
//   };
//   const statusClassMap = {
//     'open': 'bg-green-100 text-green-800',
//     'in-progress': 'bg-yellow-100 text-yellow-800',
//     'resolved': 'bg-gray-100 text-gray-800',
//   };

//   const statusText = statusMap[ticket.status] || ticket.status;
//   const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

//   return (
//     <div 
//       className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
//       onClick={() => onClick(ticket)}
//     >
//       <div className="flex justify-between items-start mb-2">
//         <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
//         <span className={`flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${statusClass} whitespace-nowrap`}>
//           {ticket.status === 'open' && (
//             <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
//           )}
//           {statusText}
//         </span>
//       </div>
//       <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>
      
//       <div className="flex justify-between items-end text-sm text-gray-500">
//         <div className="flex items-center space-x-2">
//           {/* এখানে `#1003 MEDIUM PRIORITY` এবং `Michael Brown` এর জন্য নতুন div ব্যবহার করা হয়েছে */}
//           <div className="flex items-center space-x-2">
//             <span className="text-gray-600 text-sm font-semibold whitespace-nowrap">#{ticket.id}</span>
//             <span className={`text-xs font-bold whitespace-nowrap ${priorityColorClass}`}>
//               {ticket.priority} PRIORITY
//             </span>
//           </div>
          
//           <div className="flex items-center space-x-2 whitespace-nowrap">
//             <span>{ticket.customer}</span>
//             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5m15 7.5v-7.5" />
//             </svg>
//             <span>{ticket.createdAt}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TicketCard;



import React from 'react';

const priorityTextColors = {
  HIGH: 'text-red-500',
  MEDIUM: 'text-yellow-500',
  LOW: 'text-green-500',
};

const TicketCard = ({ ticket, onClick }) => {
  const priorityColorClass = priorityTextColors[ticket.priority.toUpperCase()] || 'text-gray-400';

  const statusMap = {
    'open': 'Open',
    'in-progress': 'In-Progress',
    'resolved': 'Resolved',
  };
  const statusClassMap = {
    'open': 'bg-green-100 text-green-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    'resolved': 'bg-gray-100 text-gray-800',
  };

  const statusText = statusMap[ticket.status] || ticket.status;
  const statusClass = statusClassMap[ticket.status] || 'bg-gray-100 text-gray-800';

  // Circle color based on status
  const statusCircleColor = ticket.status === 'open'
    ? 'bg-green-500'
    : ticket.status === 'in-progress'
    ? 'bg-[#FEBB0C]' // Custom In-Progress circle color
    : 'bg-gray-400';

  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow w-full flex flex-col justify-between"
      style={{ minHeight: '220px', maxHeight: '220px' }} // fixed height
      onClick={() => onClick(ticket)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800 break-words">{ticket.title}</h3>
        <span className={`flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${statusClass}`}>
          {/* Status Circle */}
          <span className={`w-2 h-2 rounded-full mr-1 ${statusCircleColor}`}></span>
          {statusText}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 break-words">{ticket.description}</p>

      {/* Footer */}
      <div className="flex justify-between items-center text-sm text-gray-500 flex-wrap">
        {/* ID + Priority */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          <span className="text-gray-600 text-sm font-semibold">#{ticket.id}</span>
          <span className={`text-xs font-bold ${priorityColorClass}`}>{ticket.priority} PRIORITY</span>
        </div>

        {/* Customer + CreatedAt */}
        <div className="flex items-center space-x-1 text-xs text-gray-500 flex-shrink-0">
          <span>{ticket.customer}</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5m15 7.5v-7.5" />
          </svg>
          <span>{ticket.createdAt}</span>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
