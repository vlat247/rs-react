import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from './ErrorBoundary';
import ErrorTrigger from './ErrorTrigger';
import React from 'react';

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders children normally', () => {
    render(
      <ErrorBoundary>
        <h1>Hello world</h1>
      </ErrorBoundary>,
    );

    expect(screen.getByRole('heading', { name: 'Hello world' })).toBeInTheDocument();
  });

  it('catches errors and displays fallback UI', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ErrorTrigger shouldThrow />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('recovers when Try again is clicked', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const user = userEvent.setup();

    function TestApp() {
      const [shouldCrash, setShouldCrash] = React.useState(true);

      return (
        <ErrorBoundary onReset={() => setShouldCrash(false)}>
          {shouldCrash ? <ErrorTrigger shouldThrow /> : <h1>Recovered!</h1>}
        </ErrorBoundary>
      );
    }

    render(<TestApp />);

    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByRole('heading', { name: 'Recovered!' })).toBeInTheDocument();
  });
});
