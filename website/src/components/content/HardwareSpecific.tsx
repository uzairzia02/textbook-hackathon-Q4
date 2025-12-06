import React from 'react';

const HardwareSpecific = ({ children, requiredHardware }) => {
  // This is a placeholder for a component that would conditionally render content
  // based on the user's hardware profile.
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h4>Hardware-Specific Instructions (requires: {requiredHardware})</h4>
      {children}
    </div>
  );
};

export default HardwareSpecific;
