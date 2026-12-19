import { useQuery } from '@tanstack/react-query';
import { apiRequest } from './client.js';

export function usePublicSettings() {
  return useQuery({
    queryKey: ['public-settings'],
    queryFn: () => apiRequest('/settings/public'),
    retry: false,
    staleTime: 300_000,
  });
}
