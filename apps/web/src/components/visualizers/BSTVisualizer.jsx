import React from 'react';
import BinaryTreeVisualizer from './BinaryTreeVisualizer.jsx';

const BSTVisualizer = ({ root, activeNodeId }) => {
  return <BinaryTreeVisualizer root={root} activeNodeId={activeNodeId} />;
};

export default BSTVisualizer;