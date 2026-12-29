import Draggable from 'react-draggable';
import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCardPosition } from '../../app/cardPositions/CardPositions';

const DEFAULT_POSITION = { x: 0, y: 0 };
let GLOBAL_Z = 50;

export const DragWrapper = ({ children, id }) => {
  const dispatch = useDispatch();
  const position = useSelector(
    (state) => state.cardPositions[id] ?? DEFAULT_POSITION
  );
  const nodeRef = useRef(null);
  const [zIndex, setZIndex] = useState(() => ++GLOBAL_Z);

  const handleStart = () => {
    setZIndex(++GLOBAL_Z);
  };

  const handleStop = (_, data) => {
    dispatch(setCardPosition({ id, x: data.x, y: data.y }));
  };

  return (
    <Draggable
      bounds="body"
      nodeRef={nodeRef}
      position={position}
      onStart={handleStart}
      onStop={handleStop}
    >
      <div
        ref={nodeRef}
        style={{ position: 'relative', width: 'fit-content', zIndex }}
      >
        {children}
      </div>
    </Draggable>
  );
};
