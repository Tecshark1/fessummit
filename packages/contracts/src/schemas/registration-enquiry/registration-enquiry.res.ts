import { z } from 'zod';
import { registrationEnquiryBaseSchema } from '../../base/registration-enquiry.base-schema';

export const registrationEnquiryResSchema = z
  .object({
    id: registrationEnquiryBaseSchema.id,
    fullName: registrationEnquiryBaseSchema.fullName,
    jobTitle: registrationEnquiryBaseSchema.jobTitle,
    institution: registrationEnquiryBaseSchema.institution,
    country: registrationEnquiryBaseSchema.country,
    email: registrationEnquiryBaseSchema.email,
    phone: registrationEnquiryBaseSchema.phone,
    passType: registrationEnquiryBaseSchema.passType,
    preferredWorkshop: registrationEnquiryBaseSchema.preferredWorkshop,
    agreedToContact: registrationEnquiryBaseSchema.agreedToContact,
    createdAt: registrationEnquiryBaseSchema.createdAt,
    updatedAt: registrationEnquiryBaseSchema.updatedAt,
  })
  .meta({
    id: 'RegistrationEnquiryRes',
  });

export type RegistrationEnquiryRes = z.infer<typeof registrationEnquiryResSchema>;
