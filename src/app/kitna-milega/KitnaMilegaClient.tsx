'use client';
import React, { useMemo, useRef, useState } from 'react';
import { CURRENT_DA_PERCENT, ESTIMATE_DA_PERCENT, PAY_LEVELS, inr } from '@/lib/daInfo';

const FITMENTS = [1.83, 2.0, 2.28];
const HRA: Record<string, number> = { X: 30, Y: 20, Z: 10 };

export default function KitnaMilegaClient() {
  const [level, setLevel] = useState('Level 6');
  const [basic, setBasic] = useState(35400);
  const [hraClass, setHraClass] = useState('Y');
  const [months, setMonths] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const r = useMemo(() => {
    const daNow = Math.round((basic * CURRENT_DA_PERCENT) / 100);
    const daEst = Math.round((basic * ESTIMATE_DA_PERCENT) / 100);
    const monthlyGain = daEst - daNow;
    const arrears = monthlyGain * months;
    const hraNow = Math.round((basic * HRA[hraClass]) / 100);
    const grossNow = basic + daNow + hraNow;
    const scenarios = FITMENTS.map((f) => {
      const newBasic = Math.round((basic * f) / 100) * 100;
      const newHra = Math.round((newBasic * HRA[hraClass]) / 100);
      const gross = newBasic + newHra;
      return { f, newBasic, gross, gain: gross - grossNow };
    });
    return { daNow, daEst, monthlyGain, arrears, hraNow, grossNow, scenarios };
  }, [basic, hraClass, months]);

  const shareText = `${level}, basic ${inr(basic)} — DA ${ESTIMATE_DA_PERCENT}% (anumaan) par mahine ${inr(r.monthlyGain)} zyada, ${months} mahine ka arrears ${inr(r.arrears)}. 8th Pay estimate (fitment 2.0) par nayi basic ${inr(r.scenarios[1].newBasic)}. Apna hisaab dekhein: https://moneycal.in/kitna-milega/`;

  function drawCard() {
    const c = canvasRef.current; if (!c) return null;
    const x = c.getContext('2d'); if (!x) return null;
    x.fillStyle = '#0a2540'; x.fillRect(0, 0, 1080, 1080);
    x.fillStyle = '#ffc107'; x.fillRect(0, 0, 1080, 18);
    x.textAlign = 'center';
    x.fillStyle = '#ffc107'; x.font = 'bold 54px sans-serif';
    x.fillText('Kitna Milega?', 540, 130);
    x.fillStyle = '#ffffff'; x.font = 'bold 44px sans-serif';
    x.fillText(`${level} · Basic ${inr(basic)}`, 540, 220);
    x.font = '40px sans-serif'; x.fillStyle = '#bcd3ff';
    x.fillText(`DA ${CURRENT_DA_PERCENT}% → ${ESTIMATE_DA_PERCENT}% (anumaan)`, 540, 310);
    x.fillStyle = '#ffc107'; x.font = 'bold 96px sans-serif';
    x.fillText(`+${inr(r.monthlyGain)}/mahina`, 540, 450);
    x.fillStyle = '#ffffff'; x.font = 'bold 52px sans-serif';
    x.fillText(`Arrears (${months} mahine): ${inr(r.arrears)}`, 540, 560);
    x.font = '42px sans-serif'; x.fillStyle = '#bcd3ff';
    x.fillText(`8th Pay estimate nayi basic: ${inr(r.scenarios[1].newBasic)}`, 540, 670);
    x.font = '34px sans-serif';
    x.fillText('Ye anumaan hai, sarkari ghoshna nahi.', 540, 760);
    x.fillStyle = '#ffc107'; x.font = 'bold 58px sans-serif';
    x.fillText('moneycal.in/kitna-milega', 540, 900);
    x.fillStyle = '#ffffff'; x.font = '36px sans-serif';
    x.fillText('Apna hisaab khud dekhein — bina login, bina APK', 540, 980);
    return c;
  }
  function downloadCard() {
    const c = drawCard(); if (!c) return;
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png'); a.download = 'moneycal-kitna-milega.png'; a.click();
  }
  async function shareCard() {
    const c = drawCard(); if (!c) return;
    c.toBlob(async (blob) => {
      if (blob && navigator.canShare) {
        const file = new File([blob], 'moneycal-kitna-milega.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], text: shareText }); return; } catch { /* fall through */ }
        }
      }
      downloadCard();
    });
  }

  const inputCls = 'w-full rounded-xl border border-blue-200 bg-white px-3 py-3 text-base font-bold text-slate-900';
  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
      <canvas ref={canvasRef} width={1080} height={1080} className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-black text-slate-700">Pay Level
          <select className={inputCls} value={level} onChange={(e) => {
            setLevel(e.target.value);
            const p = PAY_LEVELS.find((v) => v.level === e.target.value);
            if (p) setBasic(p.entryBasic);
          }}>
            {PAY_LEVELS.map((p) => <option key={p.level}>{p.level}</option>)}
          </select>
        </label>
        <label className="text-sm font-black text-slate-700">Aapki Basic Pay (₹/mahina)
          <input type="number" min={10000} max={300000} step={100} className={inputCls}
            value={basic} onChange={(e) => setBasic(Math.max(0, Number(e.target.value) || 0))} />
        </label>
        <label className="text-sm font-black text-slate-700">HRA Shahar Class
          <select className={inputCls} value={hraClass} onChange={(e) => setHraClass(e.target.value)}>
            <option value="X">X — bada shahar (30%)</option>
            <option value="Y">Y — madhyam shahar (20%)</option>
            <option value="Z">Z — chhota shahar/gaon (10%)</option>
          </select>
        </label>
        <label className="text-sm font-black text-slate-700">Arrears kitne mahine ka?
          <select className={inputCls} value={months} onChange={(e) => setMonths(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6].map((m) => <option key={m} value={m}>{m} mahine</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#0a2540] via-blue-900 to-blue-700 p-6 text-center text-white">
        <p className="text-xs font-black uppercase tracking-widest text-blue-200">
          DA {CURRENT_DA_PERCENT}% → {ESTIMATE_DA_PERCENT}% anumaan par aapko
        </p>
        <p className="mt-2 text-5xl font-black text-amber-300">+{inr(r.monthlyGain)}<span className="text-xl text-white">/mahina</span></p>
        <p className="mt-2 text-lg font-bold">{months} mahine ka arrears: {inr(r.arrears)}</p>
        <p className="mt-1 text-sm text-blue-100">
          Abhi DA {inr(r.daNow)} · anumaan par DA {inr(r.daEst)} · abhi gross (basic+DA+HRA) lagbhag {inr(r.grossNow)}
        </p>
      </div>

      <h3 className="mt-6 text-lg font-black text-slate-950">8th Pay Commission — Nayi Basic Kitni Ho Sakti Hai? (Anumaan)</h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead><tr className="border-b border-blue-100 text-xs uppercase tracking-wider text-slate-500">
            <th className="py-2 pr-3 font-black">Fitment Scenario</th>
            <th className="py-2 pr-3 font-black">Nayi Basic</th>
            <th className="py-2 pr-3 font-black">Gross (basic+HRA)</th>
            <th className="py-2 font-black">Abhi Se Badhotri</th>
          </tr></thead>
          <tbody>
            {r.scenarios.map((s) => (
              <tr key={s.f} className="border-b border-slate-100 last:border-0">
                <td className="py-2 pr-3 font-bold">{s.f.toFixed(2)}x</td>
                <td className="py-2 pr-3 font-black text-blue-700">{inr(s.newBasic)}</td>
                <td className="py-2 pr-3">{inr(s.gross)}</td>
                <td className="py-2 font-bold text-emerald-700">{s.gain >= 0 ? '+' : ''}{inr(s.gain)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        Fitment factor sarkar ne ghoshit nahi kiya hai — 1.83 / 2.00 / 2.28 sirf charcha me chale anumaan hain.
        8th Pay lagu hone par DA nayi basic me merge hokar shunya se shuru hoga, isliye gross me DA alag se nahi joda gaya.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a className="rounded-full bg-emerald-600 px-5 py-3 font-black text-white"
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">
          WhatsApp Par Bhejein
        </a>
        <button onClick={shareCard} className="rounded-full bg-blue-600 px-5 py-3 font-black text-white">Share Card Bhejein</button>
        <button onClick={downloadCard} className="rounded-full border border-blue-200 px-5 py-3 font-black text-[#0a2540]">Card Download</button>
      </div>
      <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-bold leading-relaxed text-amber-900">
        Savdhaan: 8th Pay ya DA ke naam par koi APK app download mat karein — aise fake app se paisa chori ho raha hai.
        Ye hisaab sirf website par hai, koi login ya OTP nahi manga jata.
      </p>
    </div>
  );
}
