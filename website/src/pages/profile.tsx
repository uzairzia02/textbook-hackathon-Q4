import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => (
  <BrowserOnly>
    {() => {
      const { user } = useAuth();
      const [name, setName] = useState('');
      const [pythonProficiency, setPythonProficiency] = useState('none');
      const [rosProficiency, setRosProficiency] = useState('none');
      const [linuxProficiency, setLinuxProficiency] = useState('none');
      const [gpuType, setGpuType] = useState('');
      const [ramGb, setRamGb] = useState('');
      const [os, setOs] = useState('');
      const [edgeDevice, setEdgeDevice] = useState(false);


      if (!user) {
        return <div>Please log in to view your profile.</div>;
      }

      const handleProfileUpdate = (e) => {
        e.preventDefault();
        // In a real app, you'd call your backend here to update the user profile.
        console.log('Updating profile with:', { name, pythonProficiency, rosProficiency, linuxProficiency, gpuType, ramGb, os, edgeDevice });
      };

      return (
        <div>
          <h1>Profile</h1>
          <p>Email: {user.email}</p>
          <form onSubmit={handleProfileUpdate}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <select value={pythonProficiency} onChange={(e) => setPythonProficiency(e.target.value)}>
              <option value="none">Python Proficiency</option>
              <option value="basic">Basic</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <select value={rosProficiency} onChange={(e) => setRosProficiency(e.target.value)}>
              <option value="none">ROS Proficiency</option>
              <option value="basic">Basic</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <select value={linuxProficiency} onChange={(e) => setLinuxProficiency(e.target.value)}>
              <option value="none">Linux Proficiency</option>
              <option value="basic">Basic</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <input
              type="text"
              placeholder="GPU Type"
              value={gpuType}
              onChange={(e) => setGpuType(e.target.value)}
            />
            <input
              type="text"
              placeholder="RAM (GB)"
              value={ramGb}
              onChange={(e) => setRamGb(e.target.value)}
            />
            <input
              type="text"
              placeholder="Operating System"
              value={os}
              onChange={(e) => setOs(e.target.value)}
            />
            <label>
              <input
                type="checkbox"
                checked={edgeDevice}
                onChange={(e) => setEdgeDevice(e.target.checked)}
              />
              Edge Device
            </label>
            <button type="submit">Update Profile</button>
          </form>
        </div>
      );
    }}
  </BrowserOnly>
);

export default ProfilePage;
