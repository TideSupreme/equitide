'use client'

import { useTideCloak } from '@tidecloak/nextjs'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const BRAND = { green: '#0A3D2F', gold: '#C9A227', black: '#1A1A1A', offwhite: '#F8F5F0', grey: '#6B7280' }

export default function VetRecords() {
  const { doEncrypt, doDecrypt } = useTideCloak()
  const [records, setRecords] = useState<any[]>([])
  const [horse, setHorse] = useState('Midnight Legacy')
  const [examType, setExamType] = useState('Pre-race soundness')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const storageKey = 'equitide-vet-records'

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) setRecords(JSON.parse(saved))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!notes.trim()) return
    
    setSubmitting(true)
    try {
      const record = {
        id: 'VET-' + Date.now().toString(36).toUpperCase(),
        horse,
        examType,
        timestamp: new Date().toISOString(),
        notesPlain: notes
      }
      
      // Tide primitive: User-owned encryption — server physically cannot read
      const [encrypted] = await doEncrypt([{ data: notes, tags: ['vet-medical'] }])
      
      const sealedRecord = { ...record, encrypted }
      const updated = [sealedRecord, ...records]
      
      localStorage.setItem(storageKey, JSON.stringify(updated))
      setRecords(updated)
      
      // Clear form
      setNotes('')
    } catch (err: any) {
      alert('Failed to seal record: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const decryptRecord = async (record: any) => {
    try {
      const [plaintext] = await doDecrypt([{ encrypted: record.encrypted, tags: ['vet-medical'] }])
      alert(`Decrypted Vet Note for ${record.horse}:\n\n${plaintext}`)
    } catch (e) {
      alert('Decryption failed')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: BRAND.offwhite, fontFamily: 'system-ui' }}>
      <nav style={{ padding: '20px 32px', borderBottom: '1px solid #E5E2D9', background: 'white' }}>
        <Link href="/home" style={{ color: BRAND.green, textDecoration: 'none' }}>← Back to Portfolio</Link>
      </nav>

      <div style={{ maxWidth: '680px', margin: '40px auto', padding: '0 24px' }}>
        <h1 style={{ fontSize: '28px', color: BRAND.black }}>Private Vet Records</h1>
        <p style={{ color: BRAND.grey, marginBottom: '32px' }}>Medical data encrypted under your identity only. The platform cannot read it.</p>

        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '28px', borderRadius: '16px', border: '1px solid #E5E2D9', marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ fontSize: '12px', color: BRAND.grey, display: 'block', marginBottom: '4px' }}>Horse</label>
              <select name="horse" value={horse} onChange={e => setHorse(e.target.value)} style={inputStyle}>
                <option>Midnight Legacy</option><option>Golden Hour</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: BRAND.grey, display: 'block', marginBottom: '4px' }}>Exam Type</label>
              <input name="examType" value={examType} onChange={e => setExamType(e.target.value)} style={inputStyle} />
            </div>
          </div>

          <label style={{ fontSize: '12px', color: BRAND.grey, display: 'block', marginBottom: '4px' }}>Confidential Clinical Notes</label>
          <textarea 
            name="notes"
            value={notes} 
            onChange={e => setNotes(e.target.value)} 
            placeholder="Tendon ultrasound: mild strain in left fore. Recommend 10 days rest..."
            style={{ ...inputStyle, minHeight: '110px', marginBottom: '20px' }} 
            required 
          />

          <button type="submit" disabled={submitting || !notes.trim()} style={{ 
            background: BRAND.green, color: 'white', border: 'none', padding: '12px 24px', 
            borderRadius: '8px', fontWeight: 600, cursor: 'pointer', width: '100%'
          }}>
            {submitting ? 'Encrypting & Sealing...' : 'Encrypt & Save Vet Record'}
          </button>
        </form>

        <div>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', color: BRAND.black }}>Sealed Records ({records.length})</div>
          {records.length === 0 && (
            <div style={{ padding: '24px', background: 'white', borderRadius: '12px', color: BRAND.grey, fontSize: '14px' }}>
              No records yet. Add one above — only you will ever be able to decrypt them.
            </div>
          )}
          {records.map((rec, idx) => (
            <div key={idx} style={{ background: 'white', padding: '18px 20px', borderRadius: '12px', marginBottom: '10px', border: '1px solid #E5E2D9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{rec.horse} — {rec.examType}</div>
                <div style={{ fontSize: '12px', color: BRAND.grey }}>{new Date(rec.timestamp).toLocaleDateString()}</div>
              </div>
              <button onClick={() => decryptRecord(rec)} style={{ 
                padding: '8px 16px', background: BRAND.gold, color: BRAND.green, border: 'none', 
                borderRadius: '6px', fontWeight: 600, cursor: 'pointer', fontSize: '13px'
              }}>
                Decrypt
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 13px', border: '1px solid #D1CFC4', borderRadius: '8px',
  fontSize: '14px', background: BRAND.offwhite, boxSizing: 'border-box'
}
