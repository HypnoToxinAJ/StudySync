import React, { useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { DialogLayer } from './DialogLayer';

export const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-xl' }) => {
  const titleId = useId();
  return (
    <AnimatePresence>
      {isOpen && <DialogLayer labelledBy={titleId} onClose={onClose}>
        <div className="dialog-frame">
          <motion.div aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="dialog-shade" />
          <motion.div className={'dialog-card ' + maxWidth}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
            <div className="dialog-heading">
              <h2 id={titleId}>{title}</h2>
              <button aria-label="Close dialog" type="button" className="icon-control" onClick={onClose}><X size={18} /></button>
            </div>
            <div className="dialog-content">{children}</div>
          </motion.div>
        </div>
      </DialogLayer>}
    </AnimatePresence>
  );
};
