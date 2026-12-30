import {test} from 'node:test'
import assert from 'node:assert/strict'
import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs/promises'
test('Postgres policies separate owners, public profiles and credentials',async()=>{
 const db=new PGlite()
 const id='00000000-0000-4000-8000-000000000001'
 const other='00000000-0000-4000-8000-000000000002'
 try{
 await db.exec(`create schema auth;
 create role anon; create role authenticated; create role service_role bypassrls;
 create table auth.users(id uuid primary key);
 insert into auth.users values ('${id}'), ('${other}');
 create function auth.uid() returns uuid language sql stable as $$select '${id}'::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as $$select '{}'::jsonb$$;
 grant usage on schema auth to authenticated,anon;
 `)
 for(const name of ['schema','v2','v21','v22'])await db.exec(await fs.readFile(new URL('../supabase/'+name+'.sql',import.meta.url),'utf8'))
 const command="insert into credentials(owner_id,course,title,who,modules,score) values ($1,5,'Cybersecurity Fundamentals','Guest',8,100)"
 await db.query("insert into journeys(id,state) values ($1,'{}')",[other])
 await db.exec('set role authenticated')
 await db.query("insert into journeys(id,state) values ($1,'{}')",[id])
 await assert.rejects(db.query("insert into journeys(id,state) values ($1,'{}')",[other]))
 assert.equal((await db.query('select id from journeys')).rows.length,1)
 assert.equal((await db.query("update journeys set state='{}' where id=$1 returning id",[other])).rows.length,0)
 await db.query("insert into feedback(category,message,rating) values ('Content','Please review',4)")
 assert.equal((await db.query('select * from feedback')).rows.length,0)
 for(let i=1;i<=11;i++)assert.equal((await db.query('select take_tutor_credit() as ok')).rows[0].ok,i<=10)
 await assert.rejects(db.query(command,[id]))
 await db.query("insert into public_profiles(id,name,repos) values ($1,'Guest','[]')",[id])
 await assert.rejects(db.query("insert into public_profiles(id,name,repos) values ($1,'Other','[]')",[other]))
 await db.exec(`reset role;
 create or replace function auth.jwt() returns jsonb language sql stable as $$select '{"is_anonymous":true}'::jsonb$$;
 set role authenticated;`)
 assert.equal((await db.query('select id from journeys')).rows.length,0)
 assert.equal((await db.query("update journeys set state='{}' where id=$1 returning id",[id])).rows.length,0)
 await db.exec("set role anon")
 await assert.rejects(db.query('select * from journeys'))
 await assert.rejects(db.query('select * from credentials'))
 assert.equal((await db.query('select * from public_profiles')).rows.length,1)
 await db.exec('set role service_role')
 await db.query(command,[id])
 await assert.rejects(db.query(command,[id]))
 await db.query(command.replace('5,','29,'),[id])
 await assert.rejects(db.query(command.replace('5,','30,'),[id]))
 assert.match((await db.query('select key from credentials')).rows[0].key,/^DJ-[A-F0-9-]{36}$/)
 }finally{await db.close()}
})

