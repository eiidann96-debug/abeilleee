'use client';
import {useEffect,useState} from 'react';
export default function AdminLayout({children}){const [ok,setOk]=useState(false);useEffect(()=>{if(sessionStorage.getItem('abeille-admin-demo')==='yes')setOk(true);else location.replace('/admin/login')},[]);if(!ok)return <main className="invoice-page"><div className="invoice-card">Memeriksa akses admin...</div></main>;return <>{children}</>}
