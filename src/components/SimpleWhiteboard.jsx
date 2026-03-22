import React from 'react';
import { Tldraw } from 'tldraw';
import 'tldraw/tldraw.css';

export function SimpleWhiteboard() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Tldraw autoFocus />
    </div>
  );
}
