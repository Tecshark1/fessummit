import type { RegistrationEnquiryRes } from '@/api/generated/client';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useTranslation } from 'react-i18next';

interface ViewRegistrationEnquiryProps {
  enquiry: RegistrationEnquiryRes | null;
  onClose: () => void;
}

const ViewRegistrationEnquiry = ({ enquiry, onClose }: ViewRegistrationEnquiryProps) => {
  const { t } = useTranslation(['registration-enquiries', 'common']);

  return (
    <Dialog open={Boolean(enquiry)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader>
          <div className='flex flex-wrap items-center gap-2'>
            <DialogTitle>{enquiry?.fullName}</DialogTitle>
            {enquiry?.passType && (
              <Badge variant='secondary'>{enquiry.passType.replaceAll('_', ' ')}</Badge>
            )}
            {enquiry?.preferredWorkshop && (
              <Badge variant='outline'>{enquiry.preferredWorkshop.replaceAll('_', ' ')}</Badge>
            )}
          </div>
          <DialogDescription>
            {enquiry?.email} · {enquiry?.phone}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-3 text-sm'>
          <div className='grid grid-cols-2 gap-2'>
            <div>
              <span className='text-muted-foreground'>{t('dialog.jobTitle')}: </span>
              <span>{enquiry?.jobTitle ?? '—'}</span>
            </div>
            <div>
              <span className='text-muted-foreground'>{t('dialog.institution')}: </span>
              <span>{enquiry?.institution ?? '—'}</span>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-2'>
            <div>
              <span className='text-muted-foreground'>{t('dialog.country')}: </span>
              <span>{enquiry?.country ?? '—'}</span>
            </div>
            <div>
              <span className='text-muted-foreground'>{t('dialog.agreedToContact')}: </span>
              <span>
                {enquiry?.agreedToContact ? t('common:boolean.yes') : t('common:boolean.no')}
              </span>
            </div>
          </div>

          {enquiry?.preferredWorkshop && (
            <div>
              <span className='text-muted-foreground'>{t('dialog.preferredWorkshop')}: </span>
              <span>{enquiry.preferredWorkshop.replaceAll('_', ' ')}</span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewRegistrationEnquiry;
