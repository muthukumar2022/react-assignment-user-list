import React from "react";
import "./UserModal.css";

function UserModal({ user, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          <i class="bi bi-x"></i>
        </button>
        <h2>{user.name}</h2>

        <div className="modal-section">
          <h3>Contact Information</h3>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Website:</strong> {user.website}
          </p>
        </div>

        <div className="modal-section">
          <h3>Address</h3>
          <p>
            <strong>Street:</strong> {user.address.street}
          </p>
          <p>
            <strong>Suite:</strong> {user.address.suite}
          </p>
          <p>
            <strong>City:</strong> {user.address.city}
          </p>
          <p>
            <strong>Zipcode:</strong> {user.address.zipcode}
          </p>
          <p>
            <strong>Coordinates:</strong> Lat: {user.address.geo.lat}, Lng:{" "}
            {user.address.geo.lng}
          </p>
        </div>

        <div className="modal-section">
          <h3>Company Details</h3>
          <p>
            <strong>Name:</strong> {user.company.name}
          </p>
          <p>
            <strong>Catch Phrase:</strong> {user.company.catchPhrase}
          </p>
          <p>
            <strong>Business:</strong> {user.company.bs}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserModal;
