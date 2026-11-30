import { PreferredWorkshop } from '@excellense/db/prisma/enums';
import { z } from 'zod';

const preferredWorkshopSchema = z.enum(PreferredWorkshop).meta({
  id: 'PreferredWorkshop',
  description: 'PreferredWorkshop enum',
});

export default preferredWorkshopSchema;
