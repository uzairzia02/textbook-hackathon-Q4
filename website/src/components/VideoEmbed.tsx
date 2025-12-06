import React from 'react';

const VideoEmbed = ({ src, title }) => {
  return (
    <div style={{
      position: 'relative',
      paddingBottom: '56.25%', /* 16:9 */
      height: 0,
    }}>
      <iframe
        src={src}
        title={title}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export default VideoEmbed;
