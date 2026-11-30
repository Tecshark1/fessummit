import z from 'zod';
import passTypeSchema from './enums/pass-type.schema';
import preferredWorkshopSchema from './enums/preferred-workshop.schema';
import { zodNullableString, zodString } from './shared/string.zod';
import { zodEmail } from './shared/zodEmail';

export const registrationEnquiryBaseSchema = {
  id: z.uuid(),
  fullName: zodString('Full name'),
  jobTitle: zodNullableString('Job title'),
  institution: zodNullableString('Institution'),
  country: zodNullableString('Country', { min: 2, max: 100 }),
  email: zodEmail(),
  phone: zodString('Phone', { max: 30 }),
  passType: passTypeSchema,
  preferredWorkshop: preferredWorkshopSchema.nullable(),
  agreedToContact: z.boolean(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
