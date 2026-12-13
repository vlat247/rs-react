import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { geocodeCity, fetchWeather } from './api/weather';

vi.mock('./api/weather', () => ({
  geocodeCity: vi.fn(),
  fetchWeather: vi.fn(),
}));

const mockWeather = {
  tempC: 20,
  code: 0,
  fetchedAt: 1734000000,
};

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();

  vi.mocked(geocodeCity).mockResolvedValue({
    name: 'Astana',
    latitude: 51.17,
    longitude: 71.45,
  });

  vi.mocked(fetchWeather).mockResolvedValue(mockWeather);
});

describe('App integration', () => {
  it('searches, saves, refetches, and removes a location', async () => {
    const user = userEvent.setup();

    render(<App />);

    // Search for Astana
    await user.type(screen.getByRole('textbox'), 'Astana');

    await user.click(screen.getByRole('button', { name: /search/i }));

    // Check weather result
    expect(await screen.findByText('Astana')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();

    expect(geocodeCity).toHaveBeenCalledWith('Astana', expect.anything());

    expect(fetchWeather).toHaveBeenCalled();

    // Save location
    await user.click(screen.getByRole('button', { name: /save location/i }));

    expect(await screen.findByRole('button', { name: /refetch/i })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /remove/i })).toBeInTheDocument();

    // Refetch saved location
    await user.click(screen.getByRole('button', { name: /refetch/i }));

    expect(fetchWeather).toHaveBeenCalledTimes(2);

    // Remove saved location
    await user.click(screen.getByRole('button', { name: /remove/i }));

    expect(screen.queryByRole('button', { name: /refetch/i })).not.toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument();
  });

  it('displays an error when geocodeCity fails', async () => {
    const user = userEvent.setup();

    vi.mocked(geocodeCity).mockRejectedValueOnce(new Error('City not found'));

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'Unknown');

    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('City not found');

    expect(fetchWeather).not.toHaveBeenCalled();
  });

  it('recovers after clicking Try again', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /trigger error/i }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    expect(screen.getByRole('button', { name: /trigger error/i })).toBeInTheDocument();
  });
});
