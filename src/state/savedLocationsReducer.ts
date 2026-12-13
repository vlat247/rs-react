import type { SavedLocation, Weather } from '../types/weather';

export type SavedLocationsAction =
  | { type: 'ADD'; location: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'REFETCH_START'; id: string }
  | { type: 'REFETCH_SUCCESS'; id: string; weather: Weather }
  | { type: 'REFETCH_ERROR'; id: string; error: string };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD':
      if (state.some((location) => location.id === action.location.id)) {
        return state;
      }

      return [...state, action.location];

    case 'REMOVE':
      return state.filter((location) => location.id !== action.id);

    case 'REFETCH_START':
      return state.map((location) => {
        if (location.id !== action.id) return location;

        const { error: _error, ...rest } = location;

        return {
          ...rest,
          status: 'loading' as const,
        };
      });

    case 'REFETCH_SUCCESS':
      return state.map((location) => {
        if (location.id !== action.id) return location;

        const { error: _error, ...rest } = location;

        return {
          ...rest,
          status: 'success' as const,
          weather: action.weather,
        };
      });

    case 'REFETCH_ERROR':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'error' as const,
              error: action.error,
            }
          : location,
      );
  }
}
