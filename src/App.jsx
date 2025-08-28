import React, { Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import './App.css'

function App() {
  return (
      <Suspense 
        // fallback={ <BadLink /> }>
          fallback={<div />}>
        <AppContent />
      </Suspense>
  );
}

function AppContent() {
    // Fetch metadata from custom hook
    // const metaData = useLoadMetaData();

    // Update document title and meta tags using custom hook
    // useUpdateMetaData(metaData);
  

    // USE LOCATION GETS URL NAME
    // const location = useLocation();

  return (
    <div className='app_wrapper'>
      {/* HEADER COMPONENT */}
      <header>
        <h1>Marrey's Angel Rescue</h1>
      </header>
      <main>
          <h2>Content here</h2>
          <button>Send</button>
        </main>
      {/* ROUTES */}
      <Routes>
        
      </Routes>
      {/* FOOTER COMPONENT */}
      <footer>
        <h3>By Me</h3>
      </footer>
    </div>
  )
}

export default App
