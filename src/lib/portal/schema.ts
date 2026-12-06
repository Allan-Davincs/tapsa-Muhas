import { photoPathPattern } from './photos';
import { z } from 'zod';

export const kinds = ['news','event','resource','album','leader'] as const;
export const states = ['draft','published','archived'] as const;
export const submissionKinds = ['membership','contact','feedback','newsletter','resource-request','mentorship','outreach'] as const;
export const submissionStates = ['new','reviewed','approved','rejected','archived'] as const;
export const resourceTypes = ['Lecture Notes','Textbooks','Past Papers','Constitution & Guides'] as const;
export const years = ['Year 1','Year 2','Year 3','Year 4','All Years'] as const;
export const newsCategories = ['Announcements','Opportunities','Events','General'] as const;

export type ContentKind = typeof kinds[number];
export type SubmissionKind = typeof submissionKinds[number];
export const workspacePageSize = 40;
const txt = (min: number, max: number) => z.string().trim().min(min).max(max);
const optional = (max: number) => txt(0,max).default('');
const email = z.string().trim().email().max(254).transform(value=>value.toLowerCase());
const optionalEmail = z.union([z.literal(''),email]).default('');
const website = z.string().max(0).optional();
const service = z.object({name:txt(2,120),email,interests:txt(3,2000),website});
export const forms = {
  membership:z.object({fullName:txt(3,120),regNumber:txt(5,64).transform(value=>value.toUpperCase()),email,phone:txt(10,32).regex(/^[+0-9 .()-]+$/),yearOfStudy:z.enum(years).refine(value=>value!=='All Years'),gender:optional(50),website}),
  contact:z.object({name:txt(2,120),email,subject:txt(3,180),message:txt(10,4000),website}),
  feedback:z.object({name:optional(120),email:optionalEmail,anonymous:z.boolean(),subject:txt(3,180),message:txt(10,4000),rating:z.number().int().min(1).max(5),website})
    .transform(({anonymous,name,email:address,...record})=>anonymous?{...record,anonymous}:{...record,anonymous,name,email:address}),
  newsletter:z.object({email,website}),
  'resource-request':z.object({title:txt(3,160),course:optional(100),year:optional(50),email:optionalEmail,website}),
  mentorship:service,
  outreach:service,
};

const mediaUrl=txt(1,1000).refine(value=>{
  if (photoPathPattern.test(value)) return true;
  if (/^\/(?:images|files)\/[a-z0-9._/-]+$/i.test(value) && !value.includes('..')) return true;
  try { const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password; } catch { return false; }
},'Use a local asset path or an HTTPS URL.');
const optionalMedia=z.union([z.literal(''),mediaUrl]).default('');
const base=z.object({id:z.string().uuid().optional(),slug:txt(1,100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),title:txt(2,160),body:optional(18000),status:z.enum(states)});
export const content=z.discriminatedUnion('kind',[
 base.extend({kind:z.literal('news'),data:z.object({category:z.enum(newsCategories)})}),
 base.extend({kind:z.literal('event'),data:z.object({date:z.string().date(),time:optional(40),location:optional(180)})}),
 base.extend({kind:z.literal('leader'),data:z.object({role:txt(2,100),term:optional(80),image:mediaUrl})}),
 base.extend({kind:z.literal('album'),data:z.object({date:optional(50),occasion:optional(80),photos:z.array(z.object({url:mediaUrl,caption:txt(1,250)})).min(1).max(30)})}),
 base.extend({kind:z.literal('resource'),data:z.object({category:z.enum(resourceTypes),yearOfStudy:z.enum(years),semester:optional(50),courseCode:optional(50),fileType:txt(1,25),fileUrl:optionalMedia,driveFileId:z.union([z.literal(''),z.string().regex(/^[a-zA-Z0-9_-]{10,160}$/)]).default('')}).refine(x=>Boolean(x.fileUrl || x.driveFileId),'Attach a file.')}),
]);
export const operation=z.discriminatedUnion('action',[
 z.object({action:z.literal('content.save'),item:content}),
 z.object({action:z.literal('content.archive'),id:z.string().uuid()}),
 z.object({action:z.literal('content.status'),id:z.string().uuid(),status:z.enum(states)}),
 z.object({action:z.literal('membership.save'),id:z.string().uuid().optional(),item:forms.membership.omit({website:true})}),
 z.object({action:z.literal('submission.status'),id:z.string().uuid(),status:z.enum(submissionStates)}),
]);
export type ContentItem=z.infer<typeof content>&{id:string;updated_at:string};
export type Submission={id:string;kind:SubmissionKind;reference:string;status:typeof submissionStates[number];payload:Record<string,string|number|boolean>;created_at:string;receiptChannel?: 'portal' | 'whatsapp';hasReceipt?: boolean};
export type AuditEntry={id:number;actor_id:string;action:string;target:string;target_id:string|null;created_at:string};