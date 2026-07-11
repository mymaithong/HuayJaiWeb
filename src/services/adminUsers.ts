import { httpsCallable } from 'firebase/functions'
import { functions } from '../firebase'
import type { AdminUser } from '../types/admin'
export async function listAdminUsers(search = ''): Promise<AdminUser[]> { const call = httpsCallable<{search:string;limit:number},{users:AdminUser[]}>(functions, 'listAdminUsers'); const result = await call({ search, limit: 50 }); return result.data.users }

