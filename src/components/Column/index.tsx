// Source: https://docusaurus.community/knowledge/component-library/new/Columns/

import React, { ReactNode, CSSProperties } from 'react';
// Import clsx library for conditional classes.
import clsx from 'clsx'; 

interface ColumnProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}
// className adds classes to the column; style applies inline styles.
export default function Column({ children, className, style }: ColumnProps) {
  return (
  
      <div className={clsx('col', className)} style={style}>
        {children}
      </div>
  
  );
}
