import classnames from 'classnames';
import React from 'react';

export interface MdTableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  alignment?: 'left' | 'center' | 'right';
}

export const MdTableCell: React.FC<MdTableCellProps> = ({
  className,
  children,
  alignment = 'left',
  ...otherProps
}: MdTableCellProps) => {
  const classNames = classnames(
    'md-table__cell',
    {
      'md-table__cell--align-center': alignment === 'center',
      'md-table__cell--align-right': alignment === 'right',
    },
    className,
  );

  return (
    <td className={classNames} {...otherProps}>
      {children}
    </td>
  );
};

export default MdTableCell;
