import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import type {Line,Product} from '../types'
export const total=(items:Line[])=>items.reduce((sum,l)=>sum+l.qty*l.product.price,0)
export const useCart=create<{items:Line[],change:(p:Product,n:number)=>void,clear:()=>void}>()(persist(set=>({
items:[],clear:()=>set({items:[]}),change:(product,n)=>set(({items})=>{
 const match=items.find(l=>l.product.slug===product.slug)
 return {items:match?items.map(l=>l===match?{product,qty:l.qty+n}:l).filter(l=>l.qty>0):[...items,{product,qty:n}]}
})}),{name:'bowlin-cart'}))
