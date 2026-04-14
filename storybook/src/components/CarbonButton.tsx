import React from 'react';

const AddIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="16" height="16" fill="white" fillOpacity="0.01" style={{ mixBlendMode: 'multiply' }} />
    <path d="M8.5 7.5V4H7.5V7.5H4V8.5H7.5V12H8.5V8.5H12V7.5H8.5Z" fill="white" />
  </svg>
);

export interface CarbonButtonProps {
  label?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&display=swap');

  .carbon-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 24px;
    padding: 3px 16px;
    background-color: #0F62FE;
    border: none;
    cursor: pointer;
    font-family: 'IBM Plex Sans', -apple-system, Roboto, Helvetica, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 18px;
    letter-spacing: 0.16px;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    transition: background-color 0.1s ease;
  }

  .carbon-btn:hover:not(:disabled) {
    background-color: #0353e9;
  }

  .carbon-btn:active:not(:disabled) {
    background-color: #002d9c;
  }

  .carbon-btn:focus-visible {
    outline: 2px solid #0F62FE;
    outline-offset: 2px;
  }

  .carbon-btn:disabled {
    background-color: #8d8d8d;
    cursor: not-allowed;
  }

  .carbon-btn__icon {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
`;

export const CarbonButton: React.FC<CarbonButtonProps> = ({
  label = 'Button',
  disabled = false,
  onClick,
}) => {
  return (
    <>
      <style>{styles}</style>
      <button className="carbon-btn" disabled={disabled} onClick={onClick}>
        <span className="carbon-btn__label">{label}</span>
        <span className="carbon-btn__icon">
          <AddIcon />
        </span>
      </button>
    </>
  );
};

export default CarbonButton;
