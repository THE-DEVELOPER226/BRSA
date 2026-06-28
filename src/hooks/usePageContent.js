import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

/**
 * Hook to load + save editable page content.
 * Returns { get(key, defaultVal), save(key, val) }
 */
export function usePageContent(page) {
  const queryClient = useQueryClient();

  const { data: records = [] } = useQuery({
    queryKey: ['page-content', page],
    queryFn: () => base44.entities.PageContent.filter({ page }),
  });

  const get = (key, defaultVal = '') => {
    const r = records.find(r => r.key === key);
    return r ? r.value : defaultVal;
  };

  const save = async (key, value) => {
    const existing = records.find(r => r.key === key);
    if (existing) {
      await base44.entities.PageContent.update(existing.id, { value });
    } else {
      await base44.entities.PageContent.create({ page, key, value });
    }
    queryClient.invalidateQueries({ queryKey: ['page-content', page] });
  };

  return { get, save };
}