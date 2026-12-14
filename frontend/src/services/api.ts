import {products} from '../data/catalog'
import type {Payload,Purchase} from '../types'
export async function getProducts(){return products}
export async function getProduct(slug:string){return products.find(p=>p.slug===slug)}
export async function createOrder({items}:Payload){
 const id='BW-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()
 const order={id,time:Date.now(),items}
 localStorage.setItem('order:'+id,JSON.stringify(order))
 return order
}
export async function getOrder(id:string):Promise<Purchase|null>{return JSON.parse(localStorage.getItem('order:'+id.toUpperCase())||'null')}
