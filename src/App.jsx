// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Navbar from './Components/Navbar'
// import Banner from './Components/Banner'
// import TicketCard from './Components/TicketCard'
// import TicketSection from './Components/TicketCard'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <Navbar /> 
//       <Banner />
//       <TicketCard />
//     </>
//   )
// }

// export default App


// import React, { useState, useEffect } from 'react';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import ticketsData from './data/tickets.json';
// import Navbar from './components/Navbar';
// import Banner from './components/Banner';
// import TicketCard from './components/TicketCard';
// import TaskStatus from './components/TaskStatus';

// const App = () => {
//   const [allTickets, setAllTickets] = useState([]);
//   const [resolvedTickets, setResolvedTickets] = useState([]);

//   useEffect(() => {
//     setAllTickets(ticketsData);
//   }, []);

//   const inProgressTickets = allTickets.filter(ticket => ticket.status === 'in-progress');
//   const openAndInProgressTickets = allTickets.filter(ticket => ticket.status !== 'resolved');

//   const handleAddTicket = (ticketToAdd) => {
//     const isAlreadyInProgress = inProgressTickets.some(ticket => ticket.id === ticketToAdd.id);
//     if (isAlreadyInProgress) {
//       toast.info(`'${ticketToAdd.title}' is already in progress.`);
//       return;
//     }
    
//     const updatedTickets = allTickets.map(ticket => 
//       ticket.id === ticketToAdd.id ? { ...ticket, status: 'in-progress' } : ticket
//     );
//     setAllTickets(updatedTickets);
    
//     toast.success(`'${ticketToAdd.title}' added to Task Status!`);
//   };

//   const handleCompleteTask = (ticketId) => {
//     const ticketToComplete = allTickets.find(ticket => ticket.id === ticketId);

//     const updatedTickets = allTickets.map(ticket =>
//       ticket.id === ticketId ? { ...ticket, status: 'resolved' } : ticket
//     );
//     setAllTickets(updatedTickets);
    
//     setResolvedTickets(prevResolved => [...prevResolved, { ...ticketToComplete, status: 'resolved' }]);

//     toast.success(`'${ticketToComplete.title}' has been marked as resolved!`);
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <Banner 
//           inProgressCount={inProgressTickets.length} 
//           resolvedCount={resolvedTickets.length} 
//         />
        
//         <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <section className="lg:col-span-2">
//             <h2 className="text-2xl font-bold mb-4 text-gray-800">Customer Tickets</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {openAndInProgressTickets.map(ticket => (
//                 <TicketCard
//                   key={ticket.id}
//                   ticket={ticket}
//                   onClick={handleAddTicket}
//                 />
//               ))}
//             </div>
//           </section>
          
//           <aside>
//             <TaskStatus 
//               tasks={inProgressTickets} 
//               onCompleteTask={handleCompleteTask} 
//             />
//             {resolvedTickets.length > 0 && (
//               <div className="mt-6 bg-white rounded-lg shadow-md p-6">
//                 <h3 className="text-xl font-bold mb-4 text-gray-800">Resolved Tickets</h3>
//                 <div className="space-y-3">
//                   {resolvedTickets.map(ticket => (
//                     <div key={ticket.id} className="bg-green-100 text-green-800 p-3 rounded-lg flex items-center shadow-sm">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
//                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                       </svg>
//                       <span className="font-medium">{ticket.title}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </aside>
//         </div>
//       </main>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
    
//   );
// };

// export default App;

import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ticketsData from './data/tickets.json';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import TicketCard from './components/TicketCard';
import TaskStatus from './components/TaskStatus';
import Footer from './components/Footer'; // ✅ Footer Import

const App = () => {
  const [allTickets, setAllTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  useEffect(() => {
    setAllTickets(ticketsData);
  }, []);

  const inProgressTickets = allTickets.filter(ticket => ticket.status === 'in-progress');
  const openAndInProgressTickets = allTickets.filter(ticket => ticket.status !== 'resolved');

  const handleAddTicket = (ticketToAdd) => {
    const isAlreadyInProgress = inProgressTickets.some(ticket => ticket.id === ticketToAdd.id);
    if (isAlreadyInProgress) {
      toast.info(`'${ticketToAdd.title}' is already in progress.`);
      return;
    }
    
    const updatedTickets = allTickets.map(ticket => 
      ticket.id === ticketToAdd.id ? { ...ticket, status: 'in-progress' } : ticket
    );
    setAllTickets(updatedTickets);
    
    toast.success(`'${ticketToAdd.title}' added to Task Status!`);
  };

  const handleCompleteTask = (ticketId) => {
    const ticketToComplete = allTickets.find(ticket => ticket.id === ticketId);

    const updatedTickets = allTickets.map(ticket =>
      ticket.id === ticketId ? { ...ticket, status: 'resolved' } : ticket
    );
    setAllTickets(updatedTickets);
    
    setResolvedTickets(prevResolved => [...prevResolved, { ...ticketToComplete, status: 'resolved' }]);

    toast.success(`'${ticketToComplete.title}' has been marked as resolved!`);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-8 flex-grow">
        <Banner 
          inProgressCount={inProgressTickets.length} 
          resolvedCount={resolvedTickets.length} 
        />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Customer Tickets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {openAndInProgressTickets.map(ticket => (
                <TicketCard
                  key={ticket.id}
                  ticket={ticket}
                  onClick={handleAddTicket}
                />
              ))}
            </div>
          </section>
          
          <aside>
            <TaskStatus 
              tasks={inProgressTickets} 
              onCompleteTask={handleCompleteTask} 
            />
            {resolvedTickets.length > 0 && (
              <div className="mt-6 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Resolved Tickets</h3>
                <div className="space-y-3">
                  {resolvedTickets.map(ticket => (
                    <div key={ticket.id} className="bg-green-100 text-green-800 p-3 rounded-lg flex items-center shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">{ticket.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
      <Footer />   {/* ✅ এখানে Footer বসানো হলো */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default App;
