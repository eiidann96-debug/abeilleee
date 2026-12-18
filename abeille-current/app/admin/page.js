'use client';
import { useEffect, useMemo, useState } from 'react';
import { LayoutDashboard, Package, FileText, Users, CreditCard, Search, Plus, CheckCircle2, Clock3, Boxes, ExternalLink, Trash2, X, Copy, Sparkles } from 'lucide-react';

const seed = [
 { id:'AB-001', buyer:'Nadia', username:'nadia_shop', group:'Japan Merch Batch 01', product:'Photocard Set', qty:2, price:85000, extra:12000, payment:'Paid', packing:'Pending', checkout:false, note:'Mohon bubble wrap.' },
 { id:'AB-002', buyer:'Alya', username:'alyaaa', group:'Japan Merch Batch 01', product:'Mini Figure', qty:1, price:175000, extra:15000, payment:'Unpaid', packing:'Pending', checkout:false, note:'' },
 { id:'AB-003', buyer:'Caca', username:'caca.store', group:'Korea Collectibles', product:'Album Version B', qty:1, price:210000, extra:18000, payment:'Paid', packing:'Done Packing', checkout:true, note:'Sudah dikirim.' }
];
const money = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n||0));
function read(){ try { return JSON.parse(localStorage.getItem('abeille-orders')||'null') || seed; } catch { return seed; } }
function save(data){ localStorage.setItem('abeille-orders', JSON.stringify(data)); }
export default function Home(){
 const [orders,setOrders]=useState([]);
 const [tab,setTab]=useState('Dashboard');
 const [query,setQuery]=useState('');
 const [show,setShow]=useState(false);
 const [form,setForm]=useState({buyer:'',username:'',pin:'',group:'',product:'',qty:1,price:'',extra:0,payment:'Unpaid',packing:'Pending',note:''});
 useEffect(()=>{setOrders(read())},[]);
 const update = data => {setOrders(data);save(data)};
 const total = o => Number(o.qty)*Number(o.price)+Number(o.extra);
 const filtered=useMemo(()=>orders.filter(o=>[o.buyer,o.username,o.group,o.product,o.id].join(' ').toLowerCase().includes(query.toLowerCase())),[orders,query]);
 const paid=orders.filter(o=>o.payment==='Paid').reduce((s,o)=>s+total(o),0);
 const pending=orders.filter(o=>!o.checkout && o.packing!=='Done Packing').length;
 function add(e){e.preventDefault(); const id='AB-'+String(Date.now()).slice(-6); update([{...form,id,qty:Number(form.qty),price:Number(form.price),extra:Number(form.extra),checkout:false},...orders]);setShow(false);setForm({buyer:'',username:'',pin:'',group:'',product:'',qty:1,price:'',extra:0,payment:'Unpaid',packing:'Pending',note:''});}
 function patch(id,key,value){update(orders.map(o=>o.id===id?{...o,[key]:value}:o))}
 function remove(id){if(confirm('Hapus invoice ini?'))update(orders.filter(o=>o.id!==id))}
 const nav=[['Dashboard',LayoutDashboard],['Group Order',Package],['Invoice',FileText],['Pembeli',Users],['Pembayaran',CreditCard],['Packing',Boxes]];
 return <main className="shell">
  <aside className="sidebar"><div className="brand"><span className="brand-mark">a</span><div><b>ABEILLE</b><small>GROUP ORDER</small></div></div><div className="nav-label">WORKSPACE</div>{nav.map(([n,I])=><button key={n} onClick={()=>setTab(n)} className={'nav '+(tab===n?'active':'')}><I size={17}/>{n}</button>)}<div className="side-bottom"><img src="/abeille-mascot.png"/><b>Little things, lovely finds.</b><small>Manage your orders with love ♡</small></div></aside>
  <section className="main"><header><div><span className="eyebrow">ABEILLE / WORKSPACE</span><h1>{tab==='Dashboard'?'Dashboard':tab+' Management'}</h1><p>Kelola group order dan invoice dengan lebih mudah.</p></div><button className="primary" onClick={()=>setShow(true)}><Plus size={17}/> Buat Invoice</button></header>
   <div className="stats">
    <article><span>Total Invoice</span><strong>{orders.length}</strong><small><FileText size={14}/> Semua pesanan</small></article>
    <article><span>Pembayaran Masuk</span><strong>{money(paid)}</strong><small><CheckCircle2 size={14}/> Status paid</small></article>
    <article><span>Perlu Diproses</span><strong>{pending}</strong><small><Clock3 size={14}/> Belum selesai packing</small></article>
    <article><span>Group Order Aktif</span><strong>{new Set(orders.map(o=>o.group).filter(Boolean)).size}</strong><small><Package size={14}/> Berdasarkan batch</small></article>
   </div>
   <div className="toolbar"><div><h2>{tab==='Dashboard'?'Pesanan Terbaru':tab==='Packing'?'Packing Tracker':'Daftar Invoice'}</h2><p>Perbarui status dan pantau setiap pesanan.</p></div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama, invoice, atau batch..."/></label></div>
   <div className="table-wrap"><table><thead><tr><th>INVOICE / PEMBELI</th><th>GROUP ORDER</th><th>PRODUK</th><th>TOTAL</th><th>PEMBAYARAN</th><th>PACKING</th><th>AKSI</th></tr></thead><tbody>{filtered.map(o=><tr key={o.id}><td><b>{o.id}</b><small>{o.buyer} · @{o.username}</small></td><td>{o.group}</td><td>{o.product}<small>Qty: {o.qty}</small></td><td><b>{money(total(o))}</b></td><td><select value={o.payment} onChange={e=>patch(o.id,'payment',e.target.value)} className={'status '+(o.payment==='Paid'?'green':'yellow')}><option>Unpaid</option><option>Waiting for Confirmation</option><option>Paid</option><option>Overdue</option></select></td><td><select value={o.packing} onChange={e=>patch(o.id,'packing',e.target.value)} className={'status '+(o.packing==='Done Packing'?'green':'yellow')}><option>Pending</option><option>Processing</option><option>Done Packing</option></select></td><td><div className="actions"><button title="Salin link invoice" onClick={()=>navigator.clipboard?.writeText(location.origin+'/invoice/'+o.id)}><Copy size={15}/></button><a title="Buka invoice" href={'/invoice/'+o.id} target="_blank"><ExternalLink size={15}/></a><button title="Hapus" onClick={()=>remove(o.id)}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">Belum ada invoice yang cocok. ♡</div>}</div>
   <footer><span>♡ ABEILLE GROUP ORDER</span><span>Sweet finds, happy parcels.</span></footer>
  </section>
  {show&&<div className="overlay"><form className="modal" onSubmit={add}><button type="button" className="close" onClick={()=>setShow(false)}><X/></button><span className="eyebrow">NEW ORDER</span><h2>Buat invoice baru ✿</h2><div className="form-grid">{[['Nama pembeli','buyer'],['Username Shopee','username'],['Kode akses buyer (4 digit)','pin'],['Nama Group Order','group'],['Nama produk','product'],['Jumlah','qty'],['Harga satuan (Rp)','price'],['Biaya tambahan (Rp)','extra']].map(([label,key])=><label key={key}>{label}<input required={['buyer','group','product','price','pin'].includes(key)} type={['qty','price','extra','pin'].includes(key)?'number':'text'} min={key==='qty'?1:0} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}</div><label className="full">Catatan admin<textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/></label><button className="primary submit">Simpan Invoice</button></form></div>}
 </main>
}
