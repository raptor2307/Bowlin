export type Product={slug:string,name:string,price:number,ingredients:string,description:string,color:string,kcal:number,protein:number}
export type Line={product:Product,qty:number}
export type Purchase={id:string,time:number,items:Line[]}
export type Payload={items:Line[],name:string,address:string,phone:string}
