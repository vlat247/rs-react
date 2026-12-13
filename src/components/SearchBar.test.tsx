import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders the search input', () => {
    render(<SearchBar units="metric" onSearch={vi.fn()} onUnitsChange={vi.fn()} />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('calls onSearch when the form is submitted', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar units="metric" onSearch={onSearch} onUnitsChange={vi.fn()} />);

    await user.type(screen.getByRole('textbox'), 'Astana');
    await user.click(screen.getByRole('button'));

    expect(onSearch).toHaveBeenCalled();
  });

  it('renders the units selector', () => {
    render(<SearchBar units="metric" onSearch={vi.fn()} onUnitsChange={vi.fn()} />);

    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });
});
