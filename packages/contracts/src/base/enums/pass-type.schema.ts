import { PassType } from '@excellense/db/prisma/enums';
import { z } from 'zod';

const passTypeSchema = z.enum(PassType).meta({
  id: 'PassType',
  description: 'PassType enum',
});

export default passTypeSchema;
