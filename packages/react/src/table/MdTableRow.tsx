import classnames from 'classnames';
import React from 'react';

export type MdTableRowProps = React.HTMLAttributes<HTMLTableRowElement>;

export const MdTableRow: React.FC<MdTableRowProps> = ({ className, children, ...otherProps }: MdTableRowProps) => {
  return (
    <tr className={classnames('md-table__row', className)} {...otherProps}>
      {children}
    </tr>
  );
};

export default MdTableRow;
