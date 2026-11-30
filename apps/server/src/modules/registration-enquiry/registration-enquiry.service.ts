import prisma from '@/db';
import { PageMapper } from '@/mapper/page.mapper';
import type { CreateRegistrationEnquiryReq } from '@excellense/contracts/schemas/registration-enquiry/create-registration-enquiry.req';
import type { RegistrationEnquiryQueryParamsTypes } from '@excellense/contracts/schemas/registration-enquiry/get-registration-enquiries-query-params.req';
import type { Prisma } from '@excellense/db/prisma';
import { RegistrationEnquiryMapper } from './registration-enquiry.mapper';

class RegistrationEnquiryService {
  listAll = async (query: RegistrationEnquiryQueryParamsTypes['Query']) => {
    const skip = (query.page - 1) * query.size;
    const take = query.size;

    const where: Prisma.RegistrationEnquiryWhereInput = {};

    if (query.search && query.search.trim().length > 0) {
      const searchValue = query.search.trim();
      where.OR = [
        { fullName: { contains: searchValue, mode: 'insensitive' } },
        { email: { contains: searchValue, mode: 'insensitive' } },
        { phone: { contains: searchValue, mode: 'insensitive' } },
        { institution: { contains: searchValue, mode: 'insensitive' } },
        { jobTitle: { contains: searchValue, mode: 'insensitive' } },
        { country: { contains: searchValue, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.RegistrationEnquiryOrderByWithRelationInput = {
      [query.sortBy]: query.order,
    };

    const [content, totalElements] = await Promise.all([
      prisma.registrationEnquiry.findMany({
        skip,
        take,
        where,
        orderBy,
      }),
      prisma.registrationEnquiry.count({ where }),
    ]);

    const data = content.map(RegistrationEnquiryMapper.toRes);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data,
    });
  };

  create = async (input: CreateRegistrationEnquiryReq) => {
    const enquiry = await prisma.registrationEnquiry.create({
      data: input,
    });

    return RegistrationEnquiryMapper.toRes(enquiry);
  };
}

export const registrationEnquiryService = new RegistrationEnquiryService();
