import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SavedLocations from './SavedLocations';
import type { SavedLocation } from '../types/weather';

const mockLocations: SavedLocation[] = [
  {
    id: 'astana-1',
    name: 'Astana',
    latitude: 51.1694,
    longitude: 71.4491,
    units: 'metric',
    status: 'success',
    weather: {
      tempC: 20,
      code: 0,
      fetchedAt: 1734000000,
    },
  },
];

describe('SavedLocations', () => {
  it('renders empty state when there are no saved locations', () => {
    render(<SavedLocations locations={[]} onRefetch={vi.fn()} onRemove={vi.fn()} />);

    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('renders saved city name and temperature', () => {
    render(<SavedLocations locations={mockLocations} onRefetch={vi.fn()} onRemove={vi.fn()} />);

    expect(screen.getByText('Astana')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
  });

  it('renders loading indicator for locations being refetched', () => {
    const locations: SavedLocation[] = [
      {
        ...mockLocations[0],
        status: 'loading',
      },
    ];

    render(<SavedLocations locations={locations} onRefetch={vi.fn()} onRemove={vi.fn()} />);

    expect(screen.getByText('Updating weather...')).toBeInTheDocument();
  });

  it('renders error alert when refetch fails', () => {
    const locations: SavedLocation[] = [
      {
        ...mockLocations[0],
        status: 'error',
        error: 'Network error',
      },
    ];

    render(<SavedLocations locations={locations} onRefetch={vi.fn()} onRemove={vi.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });

  it('calls onRefetch with the location id', async () => {
    const user = userEvent.setup();
    const onRefetch = vi.fn();

    render(<SavedLocations locations={mockLocations} onRefetch={onRefetch} onRemove={vi.fn()} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Refetch',
      }),
    );

    expect(onRefetch).toHaveBeenCalledWith('astana-1');
  });

  it('calls onRemove with the location id', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();

    render(<SavedLocations locations={mockLocations} onRefetch={vi.fn()} onRemove={onRemove} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Remove',
      }),
    );

    expect(onRemove).toHaveBeenCalledWith('astana-1');
  });
});
