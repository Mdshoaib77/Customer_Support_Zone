// // import React from 'react';

// // const TaskStatus = ({ tasks, onCompleteTask }) => {
// //   return (
// //     <div className="bg-white rounded-lg shadow-md p-6">
// //       <h2 className="text-xl font-bold mb-4 text-gray-800">Task Status</h2>
// //       <p className="text-gray-500 text-sm mb-6">Select a ticket to add to Task Status</p>

// //       {tasks.length > 0 ? (
// //         <div className="space-y-4">
// //           {tasks.map(task => (
// //             <div key={task.id} className="bg-gray-100 p-4 rounded-lg flex justify-between items-center shadow-sm">
// //               <h4 className="font-medium text-gray-700">{task.title}</h4>
// //               <button
// //                 className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-1 px-3 rounded-full transition-colors"
// //                 onClick={() => onCompleteTask(task.id)}
// //               >
// //                 Complete
// //               </button>
// //             </div>
// //           ))}
// //         </div>
// //       ) : (
// //         <div className="text-center text-gray-500 py-10">
// //           <h4 className="font-semibold mb-2">No In-Progress Tickets</h4>
// //           <p>Tickets you select will appear here.</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default TaskStatus;

// import React from 'react';

// const TaskStatus = ({ tasks, onCompleteTask }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md p-6">
//       <h2 className="text-xl font-bold mb-4 text-gray-800">Task Status</h2>
//       <p className="text-gray-500 text-sm mb-6">Select a ticket to add to Task Status</p>

//       {tasks.length > 0 ? (
//         <div className="space-y-4">
//           {tasks.map(task => (
//             <div key={task.id} className="bg-gray-100 p-4 rounded-lg flex justify-between items-center shadow-sm">
//               <h4 className="font-medium text-gray-700">{task.title}</h4>
//               <button
//                 className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-1 px-3 rounded-full transition-colors"
//                 onClick={() => onCompleteTask(task.id)}
//               >
//                 Complete
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="text-center text-gray-500 py-10">
//           <h4 className="font-semibold mb-2">No In-Progress Tickets</h4>
//           <p>Tickets you select will appear here.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskStatus;

// import React from 'react';

// const TaskStatus = ({ tasks, onCompleteTask }) => {
//   return (
//     <div >
//       <h2 className="text-xl font-bold mb-4 text-gray-800">Task Status</h2>
//       <p className="text-gray-500 text-sm mb-6">Select a ticket to add to Task Status</p>

//       {tasks.length > 0 ? (
//         <div className="space-y-4">
//           {tasks.map(task => (
//             <div key={task.id} className="bg-white p-6 rounded-lg ">
//               <h4 className="font-medium text-gray-700">{task.title}</h4>
//               <button
//                 className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold mt-2 py-2 px-30 rounded-b-sm transition-colors"
//                 onClick={() => onCompleteTask(task.id)}
//               >
//                 Complete
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="text-left text-gray-500 py-0">
//           <h4 className="text-xl font-bold mb-4 text-gray-800">Resolved Task</h4>
//           <p text-gray-500 text-sm mb-6>No resolved tasks yet.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskStatus;

import React from 'react';

const TaskStatus = ({ tasks, onCompleteTask, hasSelectedTicket, hasResolvedTasks }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800">Task Status</h2>

      {/* Show this message only when no tickets have been selected and the task list is empty. */}
      {tasks.length === 0 && !hasSelectedTicket && (
        <p className="text-gray-500 text-sm mb-6">Select a ticket to add to Task Status</p>
      )}

      {tasks.length > 0 ? (
        <div className="space-y-4">
          {tasks.map(task => (
            <div key={task.id} className="bg-white p-6 rounded-lg ">
              <h4 className="font-medium text-gray-700">{task.title}</h4>
              <button
                className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold mt-2 py-2 px-30 rounded-b-sm transition-colors"
                onClick={() => onCompleteTask(task.id)}
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Show this message only when no tasks are currently active and no tasks have been resolved. */}
          {!hasResolvedTasks && (
            <div className="text-left text-gray-500 py-0">
              <h4 className="text-xl font-bold mb-4 text-gray-800">Resolved Task</h4>
              <p className="text-gray-500 text-sm mb-6">No resolved tasks yet.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TaskStatus;