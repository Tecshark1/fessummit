import type { RegistrationEnquiryRes } from '@excellense/contracts/schemas/registration-enquiry/registration-enquiry.res';
import type { RegistrationEnquiry } from '@excellense/db/prisma';

export class RegistrationEnquiryMapper {
  static toRes = (enquiry: RegistrationEnquiry): RegistrationEnquiryRes => ({
    id: enquiry.id,
    fullName: enquiry.fullName,
    jobTitle: enquiry.jobTitle,
    institution: enquiry.institution,
    country: enquiry.country,
    email: enquiry.email,
    phone: enquiry.phone,
    passType: enquiry.passType,
    preferredWorkshop: enquiry.preferredWorkshop,
    agreedToContact: enquiry.agreedToContact,
    createdAt: enquiry.createdAt.toISOString(),
    updatedAt: enquiry.updatedAt.toISOString(),
  });
}
