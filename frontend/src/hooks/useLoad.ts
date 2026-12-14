import {useEffect,useState} from 'react'
export function useLoad<T>(load:()=>Promise<T>){
 const [value,set]=useState<T|null>()
 useEffect(()=>{let live=true;load().then(v=>{if(live)set(v)}).catch(()=>{if(live)set(null)})
 return ()=>{live=false}},[load])
 return value
}
