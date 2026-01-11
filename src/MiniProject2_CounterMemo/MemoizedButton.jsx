import React from 'react';

const MemoizedButton = React.memo(({ onClick, children }) => {
  console.log('🔘 Button rendered:', children);
  return (
    <button onClick={onClick} className="memo-button">
      {children}
    </button>
  );
});

export default MemoizedButton;
