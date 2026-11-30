import type { CreateRegistrationEnquiryReq } from '@excellense/contracts/schemas/registration-enquiry/create-registration-enquiry.req';
import type { RegistrationEnquiryRes } from '@excellense/contracts/schemas/registration-enquiry/registration-enquiry.res';
import type { Client, Options as BaseOptions, RequestResult } from './generated/client/client';
import { client } from './generated/client/client.gen';

type CreateRegistrationEnquiryData = {
  body: CreateRegistrationEnquiryReq;
  path?: never;
  query?: never;
  url: '/api/registration-enquiries';
};

type CreateRegistrationEnquiryResponses = {
  201: RegistrationEnquiryRes;
};

type Options<TData extends { url: string }, ThrowOnError extends boolean = false> = BaseOptions<
  TData,
  ThrowOnError
> & {
  client?: Client;
};

export const createRegistrationEnquiry = <ThrowOnError extends boolean = false>(
  options: Options<CreateRegistrationEnquiryData, ThrowOnError>,
): RequestResult<CreateRegistrationEnquiryResponses, unknown, ThrowOnError> =>
  (options.client ?? client).post<CreateRegistrationEnquiryResponses, unknown, ThrowOnError>({
    url: '/api/registration-enquiries',
    ...options,
  });
