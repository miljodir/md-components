import classnames from 'classnames';
import React from 'react';

export interface MdTableHeadProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  /** Keep the header visible at the top of its scroll container. Defaults to `false`. */
  sticky?: boolean;
}

export const MdTableHead: React.FC<MdTableHeadProps> = ({
  className,
  children,
  sticky = false,
  ...otherProps
}: MdTableHeadProps) => {
  return (
    <thead className={classnames('md-table__head', { 'md-table__head--sticky': sticky }, className)} {...otherProps}>
      {children}
    </thead>
  );
};

export default MdTableHead;
