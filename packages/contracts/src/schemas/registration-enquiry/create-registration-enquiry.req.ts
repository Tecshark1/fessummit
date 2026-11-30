import { z } from 'zod';
import { registrationEnquiryBaseSchema } from '../../base/registration-enquiry.base-schema';

export const createRegistrationEnquiryReqSchema = z
  .object({
    fullName: registrationEnquiryBaseSchema.fullName,
    jobTitle: registrationEnquiryBaseSchema.jobTitle,
    institution: registrationEnquiryBaseSchema.institution,
    country: registrationEnquiryBaseSchema.country,
    email: registrationEnquiryBaseSchema.email,
    phone: registrationEnquiryBaseSchema.phone,
    passType: registrationEnquiryBaseSchema.passType,
    preferredWorkshop: registrationEnquiryBaseSchema.preferredWorkshop,
    agreedToContact: registrationEnquiryBaseSchema.agreedToContact,
  })
  .meta({
    id: 'CreateRegistrationEnquiryReq',
  });

export type CreateRegistrationEnquiryReq = z.infer<typeof createRegistrationEnquiryReqSchema>;
