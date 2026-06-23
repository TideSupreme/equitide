'use client'

import { useTideCloak } from '@tidecloak/nextjs'
import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'

const BRAND = {
  green: '#0A3D2F',
  gold: '#C9A227',
  black: '#1A1A1A',
  offwhite: '#F8F5F0',
  grey: '#6B7280',
}

interface Horse {
  id: string
  name: string
  syndicate: string
  value: string
}

const horses: Horse[] = [
  { id: 'h1', name: 'Midnight Legacy', syndicate: 'Apex Partners', value: '$4.2M' },
  { id: 'h2', name: 'Golden Hour', syndicate: 'Ironwood Group', value: '$3.8M' },
]

export default function EquiTideHome() {
  const { logout, getValueFromIdToken, token } = useTideCloak()
  const [username, setUsername] = useState("")

  useEffect(() => {
    if (token) {
      const name = getValueFromIdToken("preferred_username") || "Owner"
      setUsername(name)
    }
  }, [token])

  const onLogout = useCallback(() => {
    logout()
  }, [logout])

  return (
    <div style={{ minHeight: '100vh', background: BRAND.offwhite, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Top nav */}
      <nav style={{ 
        borderBottom: '1px solid #E5E2D9', 
        background: 'white', 
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            width: '36px', height: '36px', background: BRAND.green, borderRadius: '9999px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND.gold, fontWeight: 700 
          }}>ET</div>
          <div>
            <span style={{ fontSize: '21px', fontWeight: 700, color: BRAND.black }}>EquiTide</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '14px' }}>
          <span style={{ color: BRAND.grey }}>Welcome, {username}</span>
          <button 
            onClick={onLogout}
            style={{ 
              padding: '8px 18px', background: 'transparent', border: `1px solid ${BRAND.grey}`,
              borderRadius: '999px', cursor: 'pointer', fontSize: '13px', color: BRAND.grey
            }}
          >
            Sign out
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontSize: '13px', color: BRAND.gold, fontWeight: 600, letterSpacing: '1px' }}>DASHBOARD</div>
          <h1 style={{ fontSize: '32px', margin: '4px 0 8px', color: BRAND.black }}>Your Syndicate Portfolio</h1>
          <p style={{ color: BRAND.grey, fontSize: '15px' }}>Quorum decisions. Zero single points of failure.</p>
        </div>

        {/* Horses grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginBottom: '48px' }}>
          {horses.map(horse => (
            <div key={horse.id} style={{ 
              background: 'white', borderRadius: '16px', padding: '24px', 
              border: '1px solid #E5E2D9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: BRAND.black }}>{horse.name}</div>
                  <div style={{ color: BRAND.grey, fontSize: '14px', marginTop: '2px' }}>{horse.syndicate}</div>
                </div>
                <div style={{ 
                  background: BRAND.green, color: BRAND.gold, fontSize: '12px', 
                  padding: '2px 10px', borderRadius: '999px', fontWeight: 600 
                }}>{horse.value}</div>
              </div>
              
              <div style={{ marginTop: '24px', display: 'flex', gap: '8px' }}>
                <Link href={`/propose?horse=${horse.id}`} style={{ 
                  flex: 1, textDecoration: 'none', background: BRAND.green, color: 'white',
                  padding: '10px 0', textAlign: 'center', borderRadius: '8px', fontSize: '14px', fontWeight: 500
                }}>
                  Propose Action
                </Link>
                <Link href="/vet-records" style={{ 
                  flex: 1, textDecoration: 'none', background: 'white', color: BRAND.green,
                  padding: '10px 0', textAlign: 'center', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
                  border: `1px solid ${BRAND.green}`
                }}>
                  Vet Records
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid #E5E2D9' }}>
          <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '16px', color: BRAND.black }}>Consensus Tools</div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/propose" style={actionLinkStyle}>Propose New Decision</Link>
            <Link href="/vet-records" style={actionLinkStyle}>Private Vet Notes</Link>
            <Link href="/delegate" style={actionLinkStyle}>Delegate Authority</Link>
            <Link href="/decisions" style={actionLinkStyle}>View Active Consents</Link>
          </div>
          <div style={{ marginTop: '16px', fontSize: '12px', color: BRAND.grey }}>
            Every action sealed with TideCloak policy • DPoP device-bound • Revocable delegation
          </div>
        </div>
      </div>
    </div>
  )
}

const actionLinkStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '10px 20px',
  background: BRAND.offwhite,
  color: BRAND.green,
  borderRadius: '999px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 500,
  border: '1px solid #E5E2D9'
}
