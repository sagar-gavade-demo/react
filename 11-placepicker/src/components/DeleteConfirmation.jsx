import ProgressBar from "./ProgressBar";
import { useState, useEffect } from 'react';

export default function DeleteConfirmation({ onConfirm, onCancel, onClose }) {

  useEffect(() => {
      const timer = setTimeout(() => {
        console.log('Timer');
        onClose();
      }, 3000);
  
      return () => {
        clearTimeout(timer);
      }
    }, [onClose]);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar/>
    </div>
  );
}
