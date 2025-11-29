import React, { useState } from 'react';
import StarRating from './StarRating'; // We will create this component

export default function Feedback({ txId, onClose, onSubmit }) {
    const [rating, setRating] = useState(5);
    const [wasSuccessful, setWasSuccessful] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(txId, rating, wasSuccessful);
    };

    return (
        // Reusing your modal styling classes
        <div className="create-modal-overlay"> 
            <div className="create-modal" style={{ maxWidth: 450 }}>
                <button className="create-close" onClick={onClose}>✖</button>
                <h2>Project Feedback</h2>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                    Help us improve future funding rounds by providing quick feedback on this transaction's outcome.
                </p>

                <form className="create-form" onSubmit={handleSubmit}>
                    <label>
                        Rate your experience working with the student/project:
                        <StarRating rating={rating} setRating={setRating} />
                    </label>

                    <label style={{ marginTop: '20px' }}>
                        Was the project successful?
                        <div style={{ display: 'flex', gap: '20px', marginTop: '5px' }}>
                            <label>
                                <input 
                                    type="radio" 
                                    name="success" 
                                    checked={wasSuccessful === true}
                                    onChange={() => setWasSuccessful(true)} 
                                /> 
                                Yes, Successful
                            </label>
                            <label>
                                <input 
                                    type="radio" 
                                    name="success" 
                                    checked={wasSuccessful === false}
                                    onChange={() => setWasSuccessful(false)} 
                                /> 
                                No, Unsuccessful
                            </label>
                        </div>
                    </label>

                    <div className="create-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            Skip Feedback
                        </button>
                        <button type="submit" className="btn-create">
                            Submit Feedback
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}