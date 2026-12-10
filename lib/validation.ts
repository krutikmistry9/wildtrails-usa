import {z} from 'zod';
export const credentials=z.object({email:z.email().max(254).transform(x=>x.toLowerCase().trim()),password:z.string().min(10).max(128)});
export const tripInput=z.object({title:z.string().trim().min(1).max(100),notes:z.string().max(3000).optional(),startDate:z.iso.date().nullable().optional()});
export const stopInput=z.object({parkCode:z.string().min(2).max(20),visitDate:z.iso.date().nullable().optional(),notes:z.string().max(2000).optional()});
export function dateOrNull(s?:string|null){return s?new Date(s+'T12:00:00.000Z'):null}
