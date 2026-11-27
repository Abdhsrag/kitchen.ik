'use client';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search, Phone, MessageCircle, X, PackageOpen, SearchX } from 'lucide-react';
import { supabase } from '../lib/supabase';
const money = n => `${Number(n).toLocaleString('ar-EG')} ج.م`;
const contact = (process.env.NEXT_PUBLIC_CONTACT_PHONE || '').replace(/\D/g, '');
const demo = [
{id:'p1',name:'طقم أواني الطهي',price:1850,image_url:'https://images.unsplash.com/photo-1584990347449-a5d9f4acb8e5?auto=format&fit=crop&w=800&q=80'},
{id:'p2',name:'مقلاة بمقبض خشبي',price:490,image_url:'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80'},
{id:'p3',name:'مجموعة أدوات المطبخ',price:375,image_url:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'},
{id:'p4',name:'أطباق تقديم بسيطة',price:320,image_url:'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=800&q=80'}];
export default function Store(){
 const [products,setProducts]=useState([]),[search,setSearch]=useState(''),[message,setMessage]=useState(''),[loading,setLoading]=useState(true);
 useEffect(()=>{if(!supabase){setProducts(demo);setLoading(false);return}supabase.from('products').select('*').eq('active',true).order('created_at',{ascending:false}).then(({data,error})=>{setProducts(data||[]);if(error)setMessage('تعذر تحميل المنتجات. حاول مرة أخرى.');setLoading(false)})},[]);
 const shown=useMemo(()=>products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())),[products,search]);
 function whatsapp(product){return `https://wa.me/${contact}?text=${encodeURIComponent(`مرحباً، أريد الاستفسار عن ${product.name}.`)}`}
 return <><main><section className="hero"><div className="hero-inner wrap"><div className="hero-copy"><div className="hero-logo"><img src="/kitchen-logo.svg" alt="Kitchen.ik" /></div><p className="hero-sub">تفاصيل صغيرة، فرق كبير.</p><h1>كل الحكاية<br/>تبدأ من <em>مطبخك.</em></h1><p>من أول فنجان لآخر وصفة، اختار الأدوات اللي تخلي كل يوم في مطبخك أحلى.</p><a className="button" href="#products">تسوق المنتجات <ArrowLeft size={18}/></a></div><div className="hero-image" role="img" aria-label="أدوات مطبخ وأواني طهي"/></div></section>
 
 <section className="catalog wrap" id="products"><div className="section-head"><div><span className="overline">اكتشف مجموعتنا</span><h2>حاجات حلوة لمطبخك<span>.</span></h2><p>كل اللي تحتاجه، في مكان واحد.</p></div><label className="search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن منتج" aria-label="ابحث عن منتج"/></label></div>{!supabase&&<p className="demo-note">منتجات للعرض فقط — ستظهر منتجاتك بعد ربط Supabase.</p>}{!contact&&<p className="demo-note">رقم التواصل لم يُضف بعد.</p>}{loading?<p className="empty">جاري تحميل المنتجات...</p>:shown.length?<div className="products">{shown.map(p=><article className="product" key={p.id}><div className="product-image">{p.image_url?<img src={p.image_url} alt={p.name}/>:<div className="no-image">K.</div>}</div><div className="product-info"><div><h3>{p.name}</h3></div><b>{money(p.price)}</b></div>{p.description&&<p className="product-description">{p.description}</p>}{contact&&<a className="product-contact" href={whatsapp(p)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> اسأل عن المنتج</a>}</article>)}</div>:<div className="empty-state">{search?<SearchX size={25}/>:<PackageOpen size={25}/>}<h3>{search?'مفيش نتائج للبحث':'منتجاتنا قريباً'}</h3><p>{search?'جرب كلمة تانية أو امسح البحث.':'بنجهز لك حاجات حلوة لمطبخك. تابعنا قريباً.'}</p>{search&&<button onClick={()=>setSearch('')}>مسح البحث</button>}</div>}</section>
 <section className="closing"><div className="wrap"><div><span>مطبخك يستاهل</span><h2>خلي كل يوم<br/>فيه حاجة حلوة.</h2></div>{contact?<div className="contact-links"><a href={`tel:+${contact}`}><Phone size={18}/> اتصل بنا</a><a href={`https://wa.me/${contact}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> واتساب</a></div>:<span>تواصل معانا قريباً</span>}</div></section></main>
 {message&&<div className="toast" role="status">{message}<button onClick={()=>setMessage('')} aria-label="إغلاق"><X size={16}/></button></div>}</>;
}
