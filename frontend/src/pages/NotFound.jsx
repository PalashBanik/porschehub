import { PageMessage } from '../components/State'

export default function NotFound() {
  return <PageMessage title="Wrong turn" text="That page does not exist." to="/" action="Back to home" />
}
