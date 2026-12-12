import { LegalPage, legalMetadata } from '../_components/LegalPage'

/* The privacy policy, written in the admin (Site settings → Legal pages). */
export const generateMetadata = () => legalMetadata('privacy')

export default function PrivacyPage() {
  return <LegalPage which="privacy" />
}
