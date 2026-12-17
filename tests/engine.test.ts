import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import * as E from '../src/core/engine';
import ref from '../src/reference.json';
const s:E.Sources=Object.fromEntries(E.FILES.map((f,i)=>[i,fs.readFileSync('public/data/'+f,'utf8')]));
const compare=(actual:(number|null)[],expected:number[])=>actual.forEach((v,i)=>{if(i===4||i===5)expect(v).toBeCloseTo(expected[i],6);else expect(v).toBe(expected[i])});
describe('Controles de caso CMMS',()=>{
 it('reproduce los ocho controles base',()=>compare(E.controls(E.history(s,false)),ref.reference.base));
 it('reproduce los ocho controles lote y es idempotente',()=>{compare(E.controls(E.history(s,true)),ref.reference.lot);compare(E.controls(E.history(s,true)),ref.reference.lot)});
 it('reproduce cortes y paretos',()=>{let a=E.history(s,false).cohort,m=E.modes(a);expect(m.x).toBeCloseTo(ref.reference.cuts[0] as number,8);expect(m.y).toBeCloseTo(ref.reference.cuts[1] as number,8);for(const [i,k] of (['n','h','c'] as const).entries()){let p=E.pareto(m.rows,k);expect(p[0].mode).toBe(ref.reference.leaders[i]);expect(p.at(-1)?.acc).toBeCloseTo(1,8)}const b=E.modes(a.filter(x=>x.data.Tipo_equipo==='Bomba centrífuga'));expect(b.x).toBeCloseTo(26.8);expect(b.y).toBeCloseTo(7.07014925373134,8)});
 it('coincide en los seis pilotos y no depende del lote',()=>{const p=E.metrics(s);for(const x of p){const r=ref.reference.pilot.find(y=>y[0]===x.eq)!;expect(x.n).toBe(r[4]);expect(x.rate).toBeCloseTo(r[5] as number,8);expect(x.mtbf).toBeCloseTo(r[6] as number,8);expect(x.availability).toBeCloseTo(r[7] as number,8)}expect(E.metrics({...s,7:undefined})).toEqual(p)});
 it('preserva vacíos, ceros y fechas inválidas',()=>{expect(E.num("")).toBeNull();expect(E.num("'0")).toBe(0);expect(E.date("31-02-2025 00:00")).toBeNull();expect(E.date("31-12-2025 00:00")).not.toBeNull();expect(E.metrics({...s,2:undefined}).every(x=>x.availability===null&&x.rate===null)).toBe(true)});
 it('riesgo y escalamiento del compresor',()=>{let r=E.risk(s).find(x=>x.r.Equipo==='U-100-K-008');expect(r?.value).toBe(15);expect(r?.escalate).toBe(true)});
 it('backlog y 4 órdenes sin conflicto',()=>{let p=E.planning(s,E.initialPlan(s));expect(p.records.filter(x=>x.p.status==='Programada')).toHaveLength(4);expect(p.records.filter(x=>x.p.status==='Programada').reduce((a,r)=>a+r.hh!,0)).toBe(25);expect(p.days.every(x=>x.ok)).toBe(true);for(const b of p.backlog){let x=ref.reference.backlog.find(x=>x[0]===b.esp)!;expect(b.ready).toBeCloseTo(x[5] as number,8)}});
 it('detecta conflicto real de HH y simultaneidad',()=>{const plan=E.initialPlan(s).map(p=>p.id==='TF-02'?{...p,status:'Programada' as const}:p);const d=E.planning(s,plan).days.find(x=>x.c.Fecha==='2026-01-05'&&x.c.Especialidad==='Mecánica');expect(d?.hh).toBe(16);expect(d?.peak).toBe(4);expect(d?.ok).toBe(false)});
 it('economía coincide, respetando cero y vacío',()=>{let a=E.history(s,false).cohort;let r=E.parse(s[6]).find(x=>x.Equipo==='U-100-K-008')!;let p=E.treatment(r);expect(E.economy(a,r.Equipo,r.Modo_escenario,p).net).toBeCloseTo(ref.reference.economy,5);expect(E.economy(a,r.Equipo,r.Modo_escenario,{...p,rf:0,rd:0,cost:0}).net).toBe(0);expect(E.economy(a,r.Equipo,r.Modo_escenario,{...p,rf:null}).net).toBeNull()});
});
