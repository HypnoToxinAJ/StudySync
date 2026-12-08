import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Native modal dialogs contain focus and make the workspace underneath inert.
export const DialogLayer = ({ label, labelledBy, onClose, children }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return createPortal(
    <dialog ref={ref} aria-label={label} aria-labelledby={labelledBy} className="dialog-layer"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      {children}
    </dialog>,
    document.body
  );
};
