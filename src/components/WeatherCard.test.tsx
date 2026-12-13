import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WeatherCard } from './WeatherCard';
import type { WeatherResult } from '../types/weather';

const mockResult: WeatherResult = {
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  weather: {
    tempC: 20,
    code: 0,
    fetchedAt: 1734000000,
  },
};

describe('WeatherCard', () => {
  it('renders loading state', () => {
    render(<WeatherCard status="loading" error={null} result={null} onSave={vi.fn()} />);

    expect(screen.getByText('Loading weather...')).toBeInTheDocument();
  });

  it('renders error state', () => {
    render(<WeatherCard status="error" error="Network error" result={null} onSave={vi.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });

  it('renders nothing when status is idle', () => {
    const { container } = render(
      <WeatherCard status="idle" error={null} result={null} onSave={vi.fn()} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders city name and Celsius temperature for metric units', () => {
    render(<WeatherCard status="success" error={null} result={mockResult} onSave={vi.fn()} />);

    expect(screen.getByText('Astana')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
  });

  it('converts Celsius to Fahrenheit for imperial units', () => {
    const imperialResult = {
      ...mockResult,
      units: 'imperial' as const,
    };

    render(<WeatherCard status="success" error={null} result={imperialResult} onSave={vi.fn()} />);

    expect(screen.getByText('68.0°F')).toBeInTheDocument();
  });

  it('calls onSave with the result when Save location is clicked', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    render(<WeatherCard status="success" error={null} result={mockResult} onSave={onSave} />);

    await user.click(
      screen.getByRole('button', {
        name: 'Save location',
      }),
    );

    expect(onSave).toHaveBeenCalledWith(mockResult);
  });

  it('disables the save button when location is already saved', () => {
    render(
      <WeatherCard
        status="success"
        error={null}
        result={mockResult}
        onSave={vi.fn()}
        isSaved={true}
      />,
    );

    expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
  });
});
