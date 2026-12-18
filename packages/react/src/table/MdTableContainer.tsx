import classnames from 'classnames';
import React from 'react';

export interface MdTableContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum width of the scroll container. Defaults to 100% of the available width.
   * Overflow scrolls automatically in either direction. The container is a keyboard-focusable region;
   * give it an accessible name with `aria-label` or `aria-labelledby`.
   */
  maxWidth?: React.CSSProperties['maxWidth'];
  /**
   * Maximum height of the scroll container. When content exceeds this height it scrolls vertically.
   * Without a height constraint, the container normally grows with its content.
   */
  maxHeight?: React.CSSProperties['maxHeight'];
}

export const MdTableContainer: React.FC<MdTableContainerProps> = ({
  className,
  children,
  maxWidth,
  maxHeight,
  style,
  ...otherProps
}: MdTableContainerProps) => {
  return (
    <div
      className={classnames('md-table-container', className)}
      role="region"
      // Focusable so keyboard users can scroll the content
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      {...otherProps}
      style={{
        ...style,
        ...(maxWidth !== undefined && { maxWidth }),
        ...(maxHeight !== undefined && { maxHeight }),
      }}
    >
      {children}
    </div>
  );
};

export default MdTableContainer;
