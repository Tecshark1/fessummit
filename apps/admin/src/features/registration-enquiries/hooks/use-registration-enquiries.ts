import { listRegistrationEnquiries, type RegistrationEnquiryRes } from '@/api/generated/client';
import { buildListQuery, parsePaginatedResponse, type ListQueryParams } from '@/api/pagination';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export const useRegistrationEnquiries = (params: ListQueryParams) => {
  return useQuery({
    queryKey: ['registration-enquiries', params],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const result = await listRegistrationEnquiries({
        query: buildListQuery(params) as never,
      });

      return parsePaginatedResponse<RegistrationEnquiryRes>(
        result,
        params,
        'Failed to fetch registration enquiries',
      );
    },
  });
};
