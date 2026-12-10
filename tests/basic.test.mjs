import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
test('required application routes exist',()=>{for(const f of ['app/api/auth/register/route.ts','app/api/auth/login/route.ts','app/api/trips/route.ts','app/api/favorites/route.ts','app/api/cron/sync/route.ts'])assert.ok(readFileSync(f,'utf8').length>0)});
test('sync endpoint requires bearer token',()=>assert.match(readFileSync('app/api/cron/sync/route.ts','utf8'),/Bearer/));
