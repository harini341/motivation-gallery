import React from 'react';
import './ImageCard.css';

// Reusable Image Card Component
// Receives image data via props: imageUrl, title, description
const ImageCard = ({ imageUrl, title, description }) => {
  // Handler for "View Details" button
  const handleViewDetails = () => {
    alert(`✨ "${title}"\n\n${description}\n\nKeep striving! ✨`);
  };

  return (
    <div className="image-card">
      <div className="card-image-wrapper">
        <img 
          src={imageUrl} 
          alt={title} 
          className="card-image"
          loading="lazy"
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button 
          className="view-details" 
          onClick={handleViewDetails}
          aria-label={`View details for ${title}`}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ImageCard;