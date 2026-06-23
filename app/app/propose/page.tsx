'use client'

import { useTideCloak } from '@tidecloak/nextjs'
import { useState } from 'react'
import Link from 'next/link'

const BRAND = {
  green: '#0A3D2F', gold: '#C9A227', black: '#1A1A1A', offwhite: '#F8F5F0', grey: '#6B7280'
}

export default function ProposeAction() {
  const { doEncrypt, token } = useTideCloak()
  const [horse, setHorse] = useState('Midnight Legacy')
  const [actionType, setActionType] = useState('enter-race')
  const [details, setDetails] = useState('')
  const [quorum, setQuorum] = useState('3-of-5')
  const [result, setResult] = useState<any>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payload = {
        horse,
        action: actionType,
        details: details || 'Standard stakes entry',
        quorum,
        window: '48h',
        timestamp: new Date().toISOString()
      }
      
      // Tide primitive: Policy-sealed action using org policy tags
      // This would normally use IAMService.doEncrypt with policyBytes for M-of-N
      const [encrypted] = await doEncrypt([{ 
        data: JSON.stringify(payload), 
        tags: ['syndicate-action', quorum] 
      }])
      
      const decision = {
        id: 'DEC-' + Date.now().toString(36).toUpperCase(),
        ...payload,
        sealed: encrypted,
        status: 'PENDING QUORUM'
      }
      
      // Persist to localStorage for decisions page
      const existing = JSON.parse(localStorage.getItem('equitide-decisions') || '[]')
      localStorage.setItem('equitide-decisions', JSON.stringify([decision, ...existing]))
      
      setResult(decision)
    } catch (err: any) {
      alert('Encryption failed: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: BRAND.offwhite, fontFamily: 'system-ui' }}>
      <nav style={{ padding: '20px 32px', borderBottom: '1px solid #E5E2D9', background: 'white' }}>
        <Link href="/home" style={{ color: BRAND.green, textDecoration: 'none' }}>← Back to Portfolio</Link>
      </nav>
      
      <div style={{ maxWidth: '620px', margin: '40px auto', padding: '0 24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <span style={{ color: BRAND.gold, fontSize: '12px', letterSpacing: '1.5px' }}>CONSENSUS PROTOCOL</span>
          <h1 style={{ fontSize: '28px', margin: '8px 0', color: BRAND.black }}>Propose Syndicate Action</h1>
          <p style={{ color: BRAND.grey }}>Action is sealed under TideCloak org policy. Requires quorum approval before execution.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #E5E2D9' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: BRAND.grey }}>Horse</label>
            <select name="horse" value={horse} onChange={e => setHorse(e.target.value)} style={inputStyle}>
              <option>Midnight Legacy</option>
              <option>Golden Hour</option>
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: BRAND.grey }}>Action Type</label>
            <select name="action" value={actionType} onChange={e => setActionType(e.target.value)} style={inputStyle}>
              <option value="enter-race">Enter Stakes Race</option>
              <option value="breed">Release Breeding Rights</option>
              <option value="sell">List for Private Sale</option>
              <option value="vet">Schedule Vet Exam</option>
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: BRAND.grey }}>Details / Conditions</label>
            <textarea 
              name="details"
              value={details} 
              onChange={e => setDetails(e.target.value)} 
              placeholder="e.g. Belmont Stakes, June 8, post position preference"
              style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} 
            />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: BRAND.grey }}>Quorum Policy</label>
            <select name="quorum" value={quorum} onChange={e => setQuorum(e.target.value)} style={inputStyle}>
              <option>3-of-5</option>
              <option>4-of-7</option>
              <option>2-of-3</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            style={{ 
              width: '100%', background: BRAND.green, color: 'white', border: 'none',
              padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 600, cursor: 'pointer'
            }}
          >
            {submitting ? 'Sealing with TideCloak...' : 'Seal Proposal & Request Quorum'}
          </button>
        </form>

        {result && (
          <div style={{ marginTop: '24px', background: '#F0F7F4', padding: '24px', borderRadius: '12px', border: `1px solid ${BRAND.green}` }}>
            <div style={{ color: BRAND.green, fontWeight: 600, marginBottom: '8px' }}>✓ PROPOSAL SEALED</div>
            <div style={{ fontSize: '15px', marginBottom: '4px' }}><strong>ID:</strong> {result.id}</div>
            <div><strong>Action:</strong> {result.action} on {result.horse}</div>
            <div><strong>Quorum:</strong> {result.quorum} within {result.window}</div>
            <div style={{ marginTop: '12px', fontSize: '12px', color: BRAND.grey, wordBreak: 'break-all' }}>
              Sealed ciphertext stored. Awaiting owner signatures via Tide policy.
            </div>
            <Link href="/decisions" style={{ display: 'inline-block', marginTop: '16px', color: BRAND.green, fontWeight: 500 }}>
              View all active consents →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #D1CFC4',
  fontSize: '15px', background: BRAND.offwhite, boxSizing: 'border-box'
}
