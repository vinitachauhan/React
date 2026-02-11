import React, { useState } from "react";
import "./App.css";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const ShareTooltip = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="main-box">
      {!isOpen && (
        <button className="share-button" onClick={() => setIsOpen(true)}>
          Share
        </button>
      )}

      <div className={`icons ${isOpen ? "active" : ""}`}>
        <a href="#" onClick={() => setIsOpen(false)}><FaFacebook /></a>
        <a href="#" onClick={() => setIsOpen(false)}><FaTwitter /></a>
        <a href="#" onClick={() => setIsOpen(false)}><FaInstagram /></a>
        <a href="#" onClick={() => setIsOpen(false)}><FaYoutube /></a>
      </div>

      {isOpen && (
        <div className="btn">
          <button className="cancel-button" onClick={() => setIsOpen(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default ShareTooltip;

