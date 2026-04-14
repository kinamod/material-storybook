import React from 'react';

/**
 * AddIcon renders the Carbon Design System "Add" icon (16x16).
 * The transparent rect uses mix-blend-mode: multiply for correct
 * rendering on dark backgrounds.
 */
const AddIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Transparent background rect — mix-blend-mode handled via CSS class */}
    <rect width="16" height="16" fill="white" fillOpacity="0.01" className="carbon-btn__icon-bg" />
    {/* Plus / add path */}
    <path d="M8.5 7.5V4H7.5V7.5H4V8.5H7.5V12H8.5V8.5H12V7.5H8.5Z" fill="white" />
  </svg>
);

/** Props accepted by the CarbonButton component */
export interface CarbonButtonProps {
  /** Text label rendered inside the button */
  label?: string;
  /** When true, the button is non-interactive and visually muted */
  disabled?: boolean;
  /** Callback fired when the button is clicked */
  onClick?: () => void;
}

/**
 * Component-scoped styles.
 * Follows the Carbon Design System small (sm) button spec:
 * height 24px, IBM Plex Sans typeface, and the Carbon blue palette.
 */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&display=swap');

  /* Base button — Carbon "sm" size variant */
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

  /* Hover state — one step darker in the Carbon blue ramp */
  .carbon-btn:hover:not(:disabled) {
    background-color: #0353e9;
  }

  /* Active / pressed state */
  .carbon-btn:active:not(:disabled) {
    background-color: #002d9c;
  }

  /* Keyboard-focus ring using the Carbon focus outline spec */
  .carbon-btn:focus-visible {
    outline: 2px solid #0F62FE;
    outline-offset: 2px;
  }

  /* Disabled state — neutral grey, pointer interactions removed */
  .carbon-btn:disabled {
    background-color: #8d8d8d;
    cursor: not-allowed;
  }

  /* Wrapper that keeps the icon vertically centred and prevents shrinking */
  .carbon-btn__icon {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  /* Transparent rect inside the SVG — multiply blend so it disappears on white */
  .carbon-btn__icon-bg {
    mix-blend-mode: multiply;
  }
`;

/**
 * CarbonButton — a primary action button following the Carbon Design System.
 * Renders a labelled button with an inline "Add" icon on the trailing edge.
 */
export const CarbonButton: React.FC<CarbonButtonProps> = ({
  label = 'Button',
  disabled = false,
  onClick,
}) => {
  return (
    <>
      {/* Inject scoped styles into the document head */}
      <style>{styles}</style>
      <button className="carbon-btn" disabled={disabled} onClick={onClick}>
        {/* Visible text label */}
        <span className="carbon-btn__label">{label}</span>
        {/* Trailing add icon */}
        <span className="carbon-btn__icon">
          <AddIcon />
        </span>
      </button>
    </>
  );
};

export default CarbonButton;
