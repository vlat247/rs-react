import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderAt } from '../test-utils';

describe('About route', () => {
  it('renders author info, RS School React course link, and link to characters', async () => {
    renderAt('/about');

    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();

    expect(
      screen.getByText(/Hi! I'm Vlad, a university student interested in frontend/i),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'RS School React Course' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );

    expect(screen.getByRole('link', { name: 'Explore characters' })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });
});
