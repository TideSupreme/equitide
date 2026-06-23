'use client'

import { useCallback, type CSSProperties } from 'react'
import { useTideCloak } from '@tidecloak/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const BRAND = {
  green: '#0A3D2F',
  gold: '#C9A227',
  black: '#1A1A1A',
  offwhite: '#F8F5F0',
  grey: '#6B7280',
}

export default function EquiTideLogin() {
  const { login, authenticated } = useTideCloak()
  const router = useRouter()

  const onLogin = useCallback(() => {
    login()
  }, [login])

  useEffect(() => {
    if (authenticated) {
      router.push('/home')
    }
  }, [authenticated, router])

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${BRAND.green} 0%, #05241C 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '520px',
        width: '100%',
        textAlign: 'center',
        color: BRAND.offwhite
      }}>
        {/* Logo / Brand Mark */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px'
        }}>
          <div style={{
            width: '56px',
            height: '56px',
            background: BRAND.gold,
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            color: BRAND.green,
            fontWeight: 700
          }}>ET</div>
          <div>
            <div style={{ fontSize: '42px', fontWeight: 700, letterSpacing: '-1.5px', color: BRAND.offwhite }}>EquiTide</div>
            <div style={{ fontSize: '13px', color: BRAND.gold, letterSpacing: '3px', marginTop: '-4px' }}>SYNDICATE CONSENSUS</div>
          </div>
        </div>

        <h1 style={{ fontSize: '32px', lineHeight: 1.1, marginBottom: '16px', color: BRAND.offwhite }}>
          Own the race.<br />Share the power.<br />No master key.
        </h1>
        
        <p style={{ fontSize: '17px', color: 'rgba(248,245,240,0.75)', maxWidth: '420px', margin: '0 auto 40px' }}>
          Every decision — race entry, breeding rights, sale — requires cryptographic quorum from the actual owners. The registry can&apos;t override. No manager can fast-track.
        </p>

        <button 
          onClick={onLogin}
          style={{
            background: BRAND.gold,
            color: BRAND.green,
            border: 'none',
            padding: '16px 48px',
            fontSize: '17px',
            fontWeight: 600,
            borderRadius: '9999px',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(201,162,39,0.3)',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Continue with Tide
        </button>

        <div style={{ marginTop: '48px', fontSize: '12px', opacity: 0.6 }}>
          Powered by TideCloak • DPoP-bound • Quorum-enforced
        </div>
      </div>
    </div>
  )
}
