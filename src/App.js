import React from 'react';
import './App.css';
import ImageCard from './components/ImageCard';
import { galleryImages } from './data/galleryData';

// Main App Component (Parent Component)
// - Stores image details in array (imported from data file)
// - Uses map() to dynamically render multiple ImageCard components
// - Passes image data to child components using props
// - Uses React Fragment (<>...</>) to avoid extra DOM elements
function App() {
  return (
    <div className="gallery-app">
      <div className="gallery-header">
        <h1>Motivation Gallery</h1>
        <p>Visual reminders on success, failure & perspective</p>
      </div>

      {/* Using React Fragment to avoid extra wrapper div */}
      <>
        <div className="cards-grid">
          {galleryImages.map((image) => (
            <ImageCard
              key={image.id}
              imageUrl={image.imageUrl}
              title={image.title}
              description={image.description}
            />
          ))}
        </div>
      </>

      <div className="gallery-footer">
        <span>✨ Every step counts — embrace the journey ✨</span>
      </div>
    </div>
  );
}

export default App;
