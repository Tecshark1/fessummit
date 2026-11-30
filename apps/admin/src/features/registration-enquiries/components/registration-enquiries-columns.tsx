import type { RegistrationEnquiryRes } from '@/api/generated/client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { LegacyColumnDef } from '@tanstack/react-table/legacy';
import type { TFunction } from 'i18next';
import { ArrowUpDown, Eye } from 'lucide-react';

interface GetRegistrationEnquiriesColumnsOptions {
  t: TFunction<['registration-enquiries', 'common']>;
  onView: (enquiry: RegistrationEnquiryRes) => void;
  onToggleCreatedSort: () => void;
}

export const getRegistrationEnquiriesColumns = ({
  t,
  onView,
  onToggleCreatedSort,
}: GetRegistrationEnquiriesColumnsOptions): LegacyColumnDef<RegistrationEnquiryRes>[] => [
  {
    accessorKey: 'fullName',
    header: t('columns.fullName'),
    cell: ({ row }) => <span className='font-medium'>{row.original.fullName}</span>,
  },
  {
    accessorKey: 'email',
    header: t('columns.email'),
    cell: ({ row }) => (
      <a
        href={`mailto:${row.original.email}`}
        className='text-muted-foreground hover:text-foreground underline-offset-4 hover:underline'
      >
        {row.original.email}
      </a>
    ),
  },
  {
    accessorKey: 'phone',
    header: t('columns.phone'),
  },
  {
    accessorKey: 'institution',
    header: t('columns.institution'),
    cell: ({ row }) =>
      row.original.institution ? (
        <span className='block max-w-[160px] truncate' title={row.original.institution}>
          {row.original.institution}
        </span>
      ) : (
        <span className='text-muted-foreground'>—</span>
      ),
  },
  {
    accessorKey: 'country',
    header: t('columns.country'),
    cell: ({ row }) => row.original.country ?? <span className='text-muted-foreground'>—</span>,
  },
  {
    accessorKey: 'passType',
    header: t('columns.passType'),
    cell: ({ row }) => (
      <Badge variant='secondary'>{row.original.passType.replaceAll('_', ' ')}</Badge>
    ),
  },
  {
    accessorKey: 'preferredWorkshop',
    header: t('columns.preferredWorkshop'),
    cell: ({ row }) =>
      row.original.preferredWorkshop ? (
        <Badge variant='outline'>{row.original.preferredWorkshop.replaceAll('_', ' ')}</Badge>
      ) : (
        <span className='text-muted-foreground'>—</span>
      ),
  },
  {
    accessorKey: 'createdAt',
    header: () => (
      <Button variant='ghost' size='sm' className='-ml-2 h-8 px-2' onClick={onToggleCreatedSort}>
        {t('common:table.received')}
        <ArrowUpDown className='ml-1.5 size-3.5' />
      </Button>
    ),
    cell: ({ row }) => (
      <span className='text-muted-foreground text-xs'>
        {new Date(row.original.createdAt).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </span>
    ),
  },
  {
    id: 'actions',
    header: () => <span className='sr-only'>{t('common:table.actions')}</span>,
    cell: ({ row }) => (
      <div className='flex justify-end'>
        <Button
          variant='ghost'
          size='icon-sm'
          aria-label={t('actions.viewEnquiry', { fullName: row.original.fullName })}
          onClick={() => onView(row.original)}
        >
          <Eye className='size-4' />
        </Button>
      </div>
    ),
  },
];
