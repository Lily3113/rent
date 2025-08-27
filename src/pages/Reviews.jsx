import React from 'react';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      rating: 5,
      user: 'Elliot',
      date: 'December 1, 2022',
      text: 'The beach bum is such as awesome van! Such as comfortable trip. We had it for 2 weeks and there was not a single issue. Super clean when we picked it up and the host is very comfortable and understanding. Highly recommend!',
    },
    {
      id: 2,
      rating: 5,
      user: 'Sandy',
      date: 'November 23, 2022',
      text: 'This is our third time using the Modest Explorer for our travels and we love it! No complaints, absolutely perfect!',
    },
  ];

  return (
    <div className="reviews-container">
      <div className="reviews-header">
        <div className="reviews-heading-wrapper">
          <h2 className="reviews-heading">Your reviews</h2>
          <span className="last-30-days">last <span className="link-like-text">30 days</span></span>
        </div>
        <div className="overall-rating">
          <span className="rating-value">5.0</span>
          <span className="star-rating">
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
          </span>
          <span className="rating-text">overall rating</span>
        </div>
        <div className="rating-breakdown">
          <div className="rating-row">
            <span className="rating-label">5 stars</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '100%' }}></div>
            </div>
            <span className="rating-percent">100%</span>
          </div>
          <div className="rating-row">
            <span className="rating-label">4 stars</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '0%' }}></div>
            </div>
            <span className="rating-percent">0%</span>
          </div>
          <div className="rating-row">
            <span className="rating-label">3 stars</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '0%' }}></div>
            </div>
            <span className="rating-percent">0%</span>
          </div>
          <div className="rating-row">
            <span className="rating-label">2 stars</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '0%' }}></div>
            </div>
            <span className="rating-percent">0%</span>
          </div>
          <div className="rating-row">
            <span className="rating-label">1 star</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '0%' }}></div>
            </div>
            <span className="rating-percent">0%</span>
          </div>
        </div>
      </div>
      <div className="review-list">
        <h3 className="review-heading">Reviews ({reviews.length})</h3>
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <span key={i} className="star-filled">&#9733;</span>
              ))}
            </div>
            <p className="review-meta">
              <span className="review-user">{review.user}</span>
              <span className="review-date">{review.date}</span>
            </p>
            <p className="review-text">{review.text}</p>
            {review.id !== reviews.length && <hr className="review-divider" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;