import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import HomePage from './page';

describe('HomePage', () => {
  it('shows the app name as the main heading', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Vatra Play' })).toBeInTheDocument();
  });
});
