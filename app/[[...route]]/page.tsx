import Journey from '../journey'
import { config } from '../../lib/account'
export const dynamic='force-dynamic'
export default function Page(){return <Journey settings={config()} />}
