import { z } from 'zod';
import { registrationEnquiryResSchema } from './registration-enquiry.res';

export const listRegistrationEnquiriesResSchema = z.array(registrationEnquiryResSchema).meta({
  id: 'ListRegistrationEnquiriesRes',
  description: 'List of registration enquiries',
});

export type ListRegistrationEnquiriesRes = z.infer<typeof listRegistrationEnquiriesResSchema>;
