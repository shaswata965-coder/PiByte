import { LegalPage, legalMetadata } from '../_components/LegalPage'

/* The terms of use, written in the admin (Site settings → Legal pages). */
export const generateMetadata = () => legalMetadata('terms')

export default function TermsPage() {
  return <LegalPage which="terms" />
}
