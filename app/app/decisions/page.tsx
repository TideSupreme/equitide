'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const BRAND = { green: '#0A3D2F', gold: '#C9A227', black: '#1A1A1A', offwhite: '#F8F5F0', grey: '#6B7280' }

export default function ActiveDecisions() {
  const [decisions, setDecisions] = useState<any[]>([])

  useEffect(() => {
    const data = localStorage.getItem('equitide-decisions')
    if (data) setDecisions(JSON.parse(data))
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: BRAND.offwhite, fontFamily: 'system-ui' }}>
      <nav style={{ padding: '20px 32px', borderBottom: '1px solid #E5E2D9', background: 'white' }}>
        <Link href="/home" style={{ color: BRAND.green, textDecoration: 'none' }}>← Back to Portfolio</Link>
      </nav>

      <div style={{ maxWidth: '780px', margin: '40px auto', padding: '0 24px' }}>
        <h1 style={{ fontSize: '28px', color: BRAND.black }}>Active Consents &amp; Quorum Status</h1>
        <p style={{ color: BRAND.grey }}>All actions sealed with TideCloak. No central party can override or forge consent.</p>

        {decisions.length === 0 ? (
          <div style={{ marginTop: '40px', padding: '40px', background: 'white', borderRadius: '16px', textAlign: 'center', border: '1px solid #E5E2D9' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
            <div style={{ fontWeight: 600, marginBottom: '8px' }}>No pending decisions</div>
            <p style={{ color: BRAND.grey, fontSize: '14px' }}>Propose an action from the dashboard to see quorum requests here.</p>
            <Link href="/propose" style={{ display: 'inline-block', marginTop: '16px', color: BRAND.green, fontWeight: 600 }}>Propose first action →</Link>
          </div>
        ) : (
          decisions.map((d, i) => (
            <div key={i} style={{ background: 'white', padding: '22px 26px', borderRadius: '14px', marginTop: '16px', border: '1px solid #E5E2D9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 700 }}>{d.horse}</div>
                  <div style={{ color: BRAND.grey }}>{d.action} • {d.quorum} within {d.window}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ background: '#FEF3C7', color: '#92400E', fontSize: '12px', padding: '1px 10px', borderRadius: '999px', display: 'inline-block' }}>{d.status}</div>
                  <div style={{ fontSize: '11px', color: BRAND.grey, marginTop: '4px' }}>{d.id}</div>
                </div>
              </div>
              {d.details && <div style={{ marginTop: '12px', fontSize: '14px', color: '#444' }}>{d.details}</div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
