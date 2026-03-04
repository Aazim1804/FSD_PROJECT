import { useEffect } from "react";

const Modal = ({ children, onClose }) => {
  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onMouseDown={onClose}   // ✅ use mouseDown, not click
    >
      <div
        className="modal-container"
        onMouseDown={(e) => e.stopPropagation()} // ✅ prevent bubbling
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
};

export default Modal;
