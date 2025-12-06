import React from 'react';
// Import the original mapper
import MDXComponents from '@theme-original/MDXComponents';
import CodeBlock from '@site/src/components/CodeBlock';
import Diagram from '@site/src/components/Diagram';
import VideoEmbed from '@site/src/components/VideoEmbed';

export default {
  // Re-use the default mapping
  ...MDXComponents,
  // Map our custom components to global scope
  CodeBlock,
  Diagram,
  VideoEmbed,
};
