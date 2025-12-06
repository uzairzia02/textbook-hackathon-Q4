import React, { useEffect, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useAuth } from '../context/AuthContext';
import { getProgress } from '../utils/progressTracker';
// import { getUserBookmarks, getUserProgress } from '../utils/api'; // In a real app

const DashboardPage = () => (
  <BrowserOnly>
    {() => {
      const { user } = useAuth();
      const [userProgress, setUserProgress] = useState({});
      const [userBookmarks, setUserBookmarks] = useState([]);

      useEffect(() => {
        if (user) {
          // In a real app, you would fetch these from the backend
          setUserProgress(getProgress(user.id) || {}); // Placeholder for local progress
          // setUserBookmarks(getUserBookmarks(user.id));
          // setUserProgress(getUserProgress(user.id));
        }
      }, [user]);

      if (!user) {
        return <div>Please log in to view your dashboard.</div>;
      }

      return (
        <div>
          <h1>{user.email}'s Dashboard</h1>
          <h2>Progress</h2>
          {Object.keys(userProgress).length === 0 ? (
            <p>No progress recorded yet.</p>
          ) : (
            <ul>
              {Object.entries(userProgress).map(([chapterId, progress]) => (
                <li key={chapterId}>
                  Chapter {chapterId}: {progress.completed ? 'Completed' : `Page ${progress.lastReadPage}`}
                </li>
              ))}
            </ul>
          )}

          <h2>Bookmarks</h2>
          {userBookmarks.length === 0 ? (
            <p>No bookmarks yet.</p>
          ) : (
            <ul>
              {userBookmarks.map((bookmark, index) => (
                <li key={index}>Chapter {bookmark.chapterId} - Section {bookmark.sectionId}</li>
              ))}
            </ul>
          )}

          <h2>Notes</h2>
          {/* Placeholder for displaying notes */}
          <p>Notes will be displayed here.</p>
        </div>
      );
    }}
  </BrowserOnly>
);

export default DashboardPage;
