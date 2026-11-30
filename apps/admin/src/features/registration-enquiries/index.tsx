import { useTranslation } from 'react-i18next';
import { RegistrationEnquiriesTable } from './components/registration-enquiries-table';

const RegistrationEnquiries = () => {
  const { t } = useTranslation(['registration-enquiries', 'common']);

  return (
    <div className='w-full space-y-6'>
      <div>
        <h1 className='text-2xl font-semibold tracking-tight'>{t('title')}</h1>
        <p className='text-muted-foreground text-sm'>{t('subtitle')}</p>
      </div>

      <RegistrationEnquiriesTable />
    </div>
  );
};

export default RegistrationEnquiries;
