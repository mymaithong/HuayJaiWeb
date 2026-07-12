import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db, firebaseConfigured } from './firebase'
import { listAdminUsers } from './services/adminUsers'
import type { AdminUser } from './types/admin'
import { hasAdminDashboardAccess } from './auth/adminAccess'
import './styles.css'

export default function App() {
  const [user,setUser]=useState<User|null>(null), [allowed,setAllowed]=useState(false), [loading,setLoading]=useState(true), [error,setError]=useState(''), [users,setUsers]=useState<AdminUser[]>([]), [search,setSearch]=useState('')
  useEffect(()=>onAuthStateChanged(auth, async current=>{ setUser(current); setAllowed(false); setUsers([]); setError(''); if(current){ try{ const snap=await getDoc(doc(db,'users',current.uid)); const data=snap.data(); setAllowed(data ? hasAdminDashboardAccess(data) : false); }catch{ setError('ไม่สามารถตรวจสิทธิ์ผู้ดูแลได้'); } } setLoading(false) }),[])
  async function login(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); setError(''); const form=new FormData(e.currentTarget); try{ await signInWithEmailAndPassword(auth,String(form.get('email')),String(form.get('password'))) }catch{ setError('เข้าสู่ระบบไม่สำเร็จ') } }
  async function load(){ setLoading(true); setError(''); try{ setUsers(await listAdminUsers(search)) }catch{ setError('โหลดรายชื่อไม่สำเร็จ กรุณาตรวจสิทธิ์และ Functions') }finally{ setLoading(false) } }
  if(!firebaseConfigured) return <main className="shell"><section className="card"><h1>HuayJai Admin</h1><p>ยังไม่ได้ตั้งค่า Firebase Web App ให้คัดลอก <code>.env.example</code> เป็น <code>.env.local</code> และกรอกค่าจาก Firebase Console</p></section></main>
  if(loading&&!user) return <main className="shell">กำลังตรวจสอบ…</main>
  if(!user) return <main className="shell"><form className="card form" onSubmit={login}><h1>HuayJai Admin</h1><label>อีเมลเข้าสู่ระบบ<input name="email" type="email" required autoComplete="username" /></label><label>รหัสผ่าน<input name="password" type="password" required autoComplete="current-password" /></label><button>เข้าสู่ระบบ</button>{error&&<p className="error">{error}</p>}</form></main>
  if(!allowed) return <main className="shell"><section className="card"><h1>ไม่มีสิทธิ์เข้าถึง</h1><p>บัญชีนี้ไม่ใช่ผู้ดูแลระบบ</p><button onClick={()=>signOut(auth)}>ออกจากระบบ</button></section></main>
  return <main className="shell wide"><header><div><h1>HuayJai Admin</h1><p>อ่านรายชื่อแบบ one-shot สูงสุด 50 รายการ ไม่มี polling</p></div><button className="secondary" onClick={()=>signOut(auth)}>ออกจากระบบ</button></header><section className="card"><div className="toolbar"><input aria-label="ค้นหาผู้ใช้" value={search} onChange={e=>setSearch(e.target.value)} placeholder="ค้นหาจาก batch แรก"/><button onClick={load} disabled={loading}>{loading?'กำลังโหลด…':'โหลดรายชื่อ'}</button></div>{error&&<p className="error">{error}</p>}<div className="tableWrap"><table><thead><tr><th>ชื่อผู้ใช้</th><th>ชื่อเรียก</th><th>Role</th><th>สถานะ</th><th>ผู้ให้บริการ</th></tr></thead><tbody>{users.map(item=><tr key={item.uid}><td>{item.username||item.uid}</td><td>{item.nickname||item.displayName}</td><td>{item.role}</td><td>{item.status}</td><td>{item.authProvider}</td></tr>)}</tbody></table></div>{users.length===0&&<p>ยังไม่ได้โหลดหรือไม่พบข้อมูล</p>}<p className="notice">Create / Update / Delete ยังปิดไว้จนกว่า security checklist และ backend contract จะผ่าน</p></section></main>
}
