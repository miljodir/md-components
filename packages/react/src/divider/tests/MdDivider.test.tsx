import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { MdDivider } from '../MdDivider';

describe('MdDivider', () => {
  it('renders a horizontal rule with the secondary theme by default', () => {
    const { container } = render(<MdDivider />);
    const divider = container.querySelector('hr');

    expect(divider).toBeInTheDocument();
    expect(divider).toHaveClass('md-divider', 'md-divider--secondary');
    expect(divider).toHaveAttribute('aria-hidden', 'true');
  });

  it('applies the primary theme', () => {
    const { container } = render(<MdDivider theme="primary" />);

    expect(container.querySelector('hr')).toHaveClass('md-divider--primary');
  });

  it('applies the tertiary theme', () => {
    const { container } = render(<MdDivider theme="tertiary" />);

    expect(container.querySelector('hr')).toHaveClass('md-divider--tertiary');
  });

  it('merges a custom class and forwards HTML attributes', () => {
    const { container } = render(
      <MdDivider className="custom-divider" id="section-divider" title="Section separator" />,
    );
    const divider = container.querySelector('hr');

    expect(divider).toHaveClass('md-divider', 'md-divider--secondary', 'custom-divider');
    expect(divider).toHaveAttribute('id', 'section-divider');
    expect(divider).toHaveAttribute('title', 'Section separator');
  });
});