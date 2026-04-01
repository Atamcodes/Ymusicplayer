import { useRef, useCallback } from 'react';

export default function useDragDrop(onReorder) {
  const dragItemRef = useRef(null);
  const dragOverItemRef = useRef(null);

  const handleDragStart = useCallback((index) => {
    dragItemRef.current = index;
  }, []);

  const handleDragEnter = useCallback((index) => {
    dragOverItemRef.current = index;
  }, []);

  const handleDragEnd = useCallback(() => {
    if (
      dragItemRef.current !== null &&
      dragOverItemRef.current !== null &&
      dragItemRef.current !== dragOverItemRef.current
    ) {
      onReorder(dragItemRef.current, dragOverItemRef.current);
    }
    dragItemRef.current = null;
    dragOverItemRef.current = null;
  }, [onReorder]);

  const getDragProps = useCallback((index) => ({
    draggable: true,
    onDragStart: () => handleDragStart(index),
    onDragEnter: () => handleDragEnter(index),
    onDragEnd: handleDragEnd,
    onDragOver: (e) => e.preventDefault(),
  }), [handleDragStart, handleDragEnter, handleDragEnd]);

  return { getDragProps };
}
