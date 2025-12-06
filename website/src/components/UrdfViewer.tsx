import React from 'react';

const UrdfViewer = ({ urdfPath }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p>3D URDF Viewer Placeholder for: {urdfPath}</p>
      {/* In a real app, you would integrate a library like 'three.js' or 'ros3djs' here. */}
    </div>
  );
};

export default UrdfViewer;
