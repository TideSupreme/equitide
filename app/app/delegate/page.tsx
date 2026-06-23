'use client'

import { useState } from 'react'
import Link from 'next/link'

const BRAND = { green: '#0A3D2F', gold: '#C9A227', black: '#1A1A1A', offwhite: '#F8F5F0', grey: '#6B7280' }

export default function DelegateAuthority() {
  const [trainer, setTrainer] = useState('Dr. Elena Vargas, DVM')
  const [scope, setScope] = useState('Enter one race only')
  const [duration, setDuration] = useState('24 hours')
  const [result, setResult] = useState<string | null>(null)

  const handleDelegate = (e: React.FormEvent) => {
    e.preventDefault()
    const dokenId = 'DOK-' + Math.random().toString(36).slice(2, 9).toUpperCase()
    setResult(`Doken issued: ${dokenId}\n\nTrainer: ${trainer}\nScope: ${scope}\nExpires: ${duration}\n\nRevocable instantly via TideCloak.`)
  }

  return (
    <div style={{ minHeight: '100vh', background: BRAND.offwhite, fontFamily: 'system-ui' }}>
      <nav style={{ padding: '20px 32px', borderBottom: '1px solid #E5E2D9', background: 'white' }}>
        <Link href="/home" style={{ color: BRAND.green, textDecoration: 'none' }}>← Back</Link>
      </nav>
      <div style={{ maxWidth: '560px', margin: '48px auto', padding: '0 24px' }}>
        <h1 style={{ fontSize: '28px' }}>Delegate Scoped Authority</h1>
        <p style={{ color: BRAND.grey }}>Issue a revocable Doken — trainer gets capability, never your credentials.</p>

        <form onSubmit={handleDelegate} style={{ background: 'white', padding: '28px', borderRadius: '16px', marginTop: '24px', border: '1px solid #E5E2D9' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: BRAND.grey }}>Recipient (Trainer / Vet)</label>
            <input name="trainer" value={trainer} onChange={e => setTrainer(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: BRAND.grey }}>Limited Scope</label>
            <input name="scope" value={scope} onChange={e => setScope(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', color: BRAND.grey }}>Duration</label>
            <select name="duration" value={duration} onChange={e => setDuration(e.target.value)} style={inputStyle}>
              <option>24 hours</option><option>7 days</option><option>Until revoked</option>
            </select>
          </div>
          <button type="submit" style={{ width: '100%', background: BRAND.gold, color: BRAND.green, padding: '13px', fontWeight: 700, border: 'none', borderRadius: '10px' }}>
            Issue Revocable Doken
          </button>
        </form>

        {result && <pre style={{ background: '#F0F7F4', padding: '20px', borderRadius: '12px', whiteSpace: 'pre-wrap', marginTop: '20px', fontSize: '13px', color: BRAND.black }}>{result}</pre>}
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = { width: '100%', padding: '11px', borderRadius: '8px', border: '1px solid #D1CFC4', marginTop: '4px', background: BRAND.offwhite }
