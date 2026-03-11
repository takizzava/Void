import React from "react";

interface ConfirmationDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  message,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="confdetect-dialog">
      <div className="confdetect-dialog-content">
        <p>{message}</p>
        <button onClick={onConfirm}>Continue</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
};
