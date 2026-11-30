import { route } from '@/openapi/routeBuilder';
import { createRegistrationEnquiryReqSchema } from '@excellense/contracts/schemas/registration-enquiry/create-registration-enquiry.req';
import { registrationEnquiryQueryParams } from '@excellense/contracts/schemas/registration-enquiry/get-registration-enquiries-query-params.req';
import { listRegistrationEnquiriesResSchema } from '@excellense/contracts/schemas/registration-enquiry/list-registration-enquiries.res';
import { registrationEnquiryResSchema } from '@excellense/contracts/schemas/registration-enquiry/registration-enquiry.res';
import allAdminRoles from '@excellense/contracts/utils/roles/all-admin-roles';
import express from 'express';
import { registrationEnquiryService } from './registration-enquiry.service';

const registrationEnquiryRouter = express.Router();

// GET /api/registration-enquiries
route()
  .router(registrationEnquiryRouter)
  .method('get')
  .path('/')
  .openapiPath('/api/registration-enquiries')
  .operationId('listRegistrationEnquiries')
  .summary('List all registration enquiries')
  .description('Get all registration enquiries with pagination and optional search.')
  .tags('Registration Enquiries')
  .define({
    userRoles: allAdminRoles,
    auth: true,
    validate: {
      query: registrationEnquiryQueryParams.schema,
    },
    response: listRegistrationEnquiriesResSchema,
    responses: {
      '200': {
        description: 'Registration enquiries fetched successfully',
        schema: listRegistrationEnquiriesResSchema,
      },
    },

    controller: async (req, res) => {
      const paginatedData = await registrationEnquiryService.listAll(req.query);

      res.json({
        message: 'Registration enquiries fetched successfully',
        ...paginatedData,
      });
    },
  });

// POST /api/registration-enquiries
route()
  .router(registrationEnquiryRouter)
  .method('post')
  .path('/')
  .openapiPath('/api/registration-enquiries')
  .operationId('createRegistrationEnquiry')
  .summary('Submit a registration enquiry')
  .description('Create a new registration enquiry.')
  .tags('Registration Enquiries')
  .define({
    userRoles: [],
    auth: false,
    validate: {
      body: createRegistrationEnquiryReqSchema,
    },
    response: registrationEnquiryResSchema,
    responses: {
      '201': {
        description: 'Registration enquiry submitted successfully',
        schema: registrationEnquiryResSchema,
      },
    },

    controller: async (req, res) => {
      const data = await registrationEnquiryService.create(req.body);

      res.status(201).json({
        message: 'Registration enquiry submitted successfully',
        data,
      });
    },
  });

export default registrationEnquiryRouter;
