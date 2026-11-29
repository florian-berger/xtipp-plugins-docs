// Source: https://docusaurus.community/knowledge/component-library/new/Columns/

import React, { ReactNode, CSSProperties } from 'react';
// Import clsx library for conditional classes.
import clsx from 'clsx'; 
interface ColumnsProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}
// className adds classes to the row; style applies inline styles.
export default function Columns({ children, className, style }: ColumnsProps) {
  return (
    <div className="container center">
      <div className={clsx('row', className)} style={style}>
        {children}    
      </div>
    </div>
  );
}
