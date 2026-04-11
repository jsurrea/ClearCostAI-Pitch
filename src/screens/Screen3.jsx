import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScaleToFit from '../components/ScaleToFit'
import logoUrl from '../../newlogo.png'

// ─── Typing dots ───────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '11px 15px' }}>
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          style={{ width: 8, height: 8, borderRadius: '50%', background: '#9CA3AF' }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.55, delay: i * 0.14, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ─── Bot avatar — white bg, border, logo SVG ───────────────────────────────────

function BotAvatar() {
  return (
    <div style={{
      width: 44, height: 44,
      borderRadius: '50%',
      background: '#ffffff',
      border: '2px solid #E5E7EB',
      boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      marginRight: 10, flexShrink: 0,
      alignSelf: 'flex-end',
    }}>
      <img
        src={logoUrl}
        width={44}
        height={44}
        alt="ClearCost"
        style={{ width: '100%', height: '100%', display: 'block', borderRadius: '50%', objectFit: 'cover' }}
      />
    </div>
  )
}

// ─── Chat bubble ───────────────────────────────────────────────────────────────

function Bubble({ from, children, muted = false }) {
  const isUser = from === 'user'
  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
      {!isUser && <BotAvatar />}
      <div style={{
        maxWidth: '74%',
        padding: '11px 15px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isUser ? '#E5E7EB' : '#fff',
        border: isUser ? 'none' : '1px solid #E5E7EB',
        boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
        fontFamily: 'Inter, sans-serif',
        fontSize: muted ? 13 : 14,
        color: muted ? '#9CA3AF' : '#111827',
        lineHeight: 1.55,
      }}>
        {children}
      </div>
    </div>
  )
}

// ─── Photo attachment ─────────────────────────────────────────────────────────

function PhotoAttachment() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      marginTop: 8, padding: '8px 10px',
      background: 'rgba(255,255,255,0.6)',
      borderRadius: 10, border: '1px solid rgba(0,0,0,0.08)',
    }}>
      <span style={{ fontSize: 20 }}>📷</span>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>invoice_contract_892.jpg</div>
        <div style={{ fontSize: 11, color: '#9CA3AF' }}>2.4 MB · Attachment</div>
      </div>
    </div>
  )
}

// ─── Case card ────────────────────────────────────────────────────────────────

function CaseCard() {
  return (
    <div style={{
      margin: '8px 0 2px',
      padding: '14px 16px',
      background: '#F0FDF4',
      border: '1px solid #A7F3D0',
      borderLeft: '4px solid #059669',
      borderRadius: 12,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 18 }}>🛡️</span>
        <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: '#059669' }}>Case #7741</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, color: '#6B7280' }}>Priority</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#DC2626' }}>High</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, color: '#6B7280' }}>Status</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#059669' }}>Under AI review</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: '#4AADE8', textDecoration: 'underline' }}>
          clearcost.ai/case/7741
        </div>
      </div>
    </div>
  )
}

// ─── Findings card ────────────────────────────────────────────────────────────

function FindingsCard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 2 }}>
        Here is what we have found so far:
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>📊</span>
          <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
            <strong>Overpricing detected:</strong> The desks were billed at $800 each. Verified market price (3 suppliers): <span style={{ color: '#059669', fontWeight: 700 }}>$187–$210</span>. Overcharge: <span style={{ color: '#DC2626', fontWeight: 700 }}>+280%</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>🔍</span>
          <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
            <strong>Next step:</strong> Cross-checking with the Comptroller's Office.
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── iPhone 15 frame ───────────────────────────────────────────────────────────

function IPhone({ children }) {
  return (
    <div style={{
      width: 393,
      height: 852,
      background: '#1c1c1e',
      borderRadius: 52,
      position: 'relative',
      boxShadow: '0 0 0 1.5px #444, 0 0 0 3px #222, 0 50px 100px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.08)',
    }}>
      {/* Dynamic Island */}
      <div style={{
        position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, background: '#000', borderRadius: 20,
        zIndex: 20, boxShadow: '0 0 0 2px #1c1c1e',
      }} />
      {/* Buttons */}
      <div style={{ position: 'absolute', right: -3, top: 160, width: 4, height: 70, background: '#555', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: -3, top: 140, width: 4, height: 42, background: '#555', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: -3, top: 200, width: 4, height: 70, background: '#555', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: -3, top: 282, width: 4, height: 70, background: '#555', borderRadius: 2 }} />

      {/* Screen — flex column so children can control layout */}
      <div style={{
        position: 'absolute', inset: 3,
        background: '#f2f2f7',
        borderRadius: 49,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Status bar — always above Dynamic Island content */}
        <div style={{
          height: 62,
          background: '#fff',
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between',
          padding: '0 28px 10px',
          fontSize: 13, fontWeight: 600, color: '#111827',
          fontFamily: 'Inter, sans-serif',
          flexShrink: 0,
        }}>
          <span>9:41</span>
          <span style={{ fontSize: 15, letterSpacing: 2 }}>●●● ▌</span>
        </div>

        {/* App content fills remaining space */}
        {children}
      </div>
    </div>
  )
}

// ─── Screen 3 ──────────────────────────────────────────────────────────────────

export default function Screen3() {
  const [showTyping1, setShowTyping1]   = useState(false)
  const [showResponse1, setShowResponse1] = useState(false)
  const [showTyping2, setShowTyping2]   = useState(false)
  const [showResponse2, setShowResponse2] = useState(false)
  const messagesEndRef = useRef(null)
  const userMsgRef = useRef(null)

  useEffect(() => {
    const ids = [
      // Scroll to user message on mount (message just sent)
      setTimeout(() => {
        userMsgRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      }, 200),
      // First typing indicator
      setTimeout(() => setShowTyping1(true), 700),
      // First response
      setTimeout(() => { setShowTyping1(false); setShowResponse1(true) }, 1200),
      // Second typing indicator
      setTimeout(() => setShowTyping2(true), 1300),
      // Second response (detailed findings)
      setTimeout(() => { setShowTyping2(false); setShowResponse2(true) }, 1500),
    ]
    return () => ids.forEach(clearTimeout)
  }, [])

  // Scroll to latest message when response2 appears
  useEffect(() => {
    if (showResponse2) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      }, 100)
    }
  }, [showResponse2])

  return (
    <ScaleToFit bg="#ffffff">
      <div style={{
        width: 1920, height: 1080,
        position: 'relative',
        background: 'radial-gradient(ellipse at 50% 35%, #f0fdf4 0%, #ffffff 60%)',
        overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>

        {/*
          transformOrigin '50% 8%' keeps the top of the iPhone visible when zoomed.
          The dynamic island and chat header remain on screen at 1.4× scale.
        */}
        <motion.div
          style={{ position: 'relative', zIndex: 10, transformOrigin: '50% 8%' }}
          animate={{ scale: showResponse2 ? 1.48 : 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <IPhone>
            {/* ── Chat app (flex column filling screen below status bar) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>

              {/* Sticky chat header — NEVER scrolls */}
              <div style={{
                background: '#fff',
                borderBottom: '1px solid #E5E7EB',
                padding: '12px 18px',
                display: 'flex', alignItems: 'center', gap: 12,
                flexShrink: 0,
              }}>
                {/* Avatar with logo */}
                <div style={{
                  width: 46, height: 46,
                  borderRadius: '50%',
                  background: '#ffffff',
                  border: '2px solid #E5E7EB',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', flexShrink: 0,
                }}>
                  <img
                    src={logoUrl}
                    width={46}
                    height={46}
                    alt="ClearCost"
                    style={{ width: '100%', height: '100%', display: 'block', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', bottom: 2, right: 2, width: 11, height: 11, borderRadius: '50%', background: '#10B981', border: '2px solid #fff' }} />
                </div>
                <div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 16, color: '#111827' }}>ClearCost AI</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span>🔒</span> Anonymous · Encrypted
                  </div>
                </div>
              </div>

              {/* Scrollable messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px', display: 'flex', flexDirection: 'column' }}>

                <div style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', marginBottom: 12, fontFamily: 'Inter' }}>
                  Earlier today
                </div>

                <Bubble from="user" muted>Is this platform completely anonymous?</Bubble>
                <Bubble from="ai" muted>Yes, completely. No name, email, or ID. End-to-end encrypted.</Bubble>

                <Bubble from="user" muted>Can I track my report after sending it?</Bubble>
                <Bubble from="ai" muted>Yes — you receive a unique case number to check the status anytime.</Bubble>

                <Bubble from="user" muted>What happens after I submit a report?</Bubble>
                <Bubble from="ai" muted>Our AI agents cross-check market data and detect irregularities automatically.</Bubble>

                <div style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', margin: '12px 0', fontFamily: 'Inter' }}>
                  Right now
                </div>

                {/* User message — appears as if just sent */}
                <motion.div
                  ref={userMsgRef}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  <Bubble from="user">
                    <div>
                      I want to report a serious irregularity in Valledupar. The Department of Education awarded 200 desks at $800 each.
                      <br />
                      I am attaching the invoice I received from an internal source.
                      <PhotoAttachment />
                    </div>
                  </Bubble>
                </motion.div>

                {/* First typing indicator */}
                <AnimatePresence>
                  {showTyping1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ display: 'flex', alignItems: 'flex-end', gap: 0, marginBottom: 10 }}
                    >
                      <BotAvatar />
                      <div style={{ borderRadius: '18px 18px 18px 4px', background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
                        <TypingDots />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* First AI response — acknowledgment + case card */}
                <AnimatePresence>
                  {showResponse1 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                      <Bubble from="ai">
                        <div>
                          <div style={{ marginBottom: 8, fontSize: 16, fontWeight: 700, color: '#059669' }}>
                            Report received.
                          </div>
                          <div style={{ marginBottom: 6 }}>
                            Our agents are already cross-checking market data and verifying the supplier. We have assigned the following case:
                          </div>
                          <CaseCard />
                        </div>
                      </Bubble>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Second typing indicator */}
                <AnimatePresence>
                  {showTyping2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ display: 'flex', alignItems: 'flex-end', gap: 0, marginBottom: 10 }}
                    >
                      <BotAvatar />
                      <div style={{ borderRadius: '18px 18px 18px 4px', background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
                        <TypingDots />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Second AI response — detailed findings */}
                <AnimatePresence>
                  {showResponse2 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                      <Bubble from="ai">
                        <FindingsCard />
                      </Bubble>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={messagesEndRef} style={{ height: 1 }} />
              </div>

              {/* Input bar — always at bottom */}
              <div style={{
                background: '#fff',
                borderTop: '1px solid #E5E7EB',
                padding: '10px 14px 22px',
                display: 'flex', alignItems: 'center', gap: 10,
                flexShrink: 0,
              }}>
                <div style={{ flex: 1, background: '#F3F4F6', borderRadius: 24, padding: '11px 16px', fontSize: 14, color: '#9CA3AF', fontFamily: 'Inter' }}>
                  Report anonymously...
                </div>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>
                  ↑
                </div>
              </div>
            </div>
          </IPhone>
        </motion.div>

        <div style={{
          position: 'absolute', bottom: 26, right: 'calc(var(--safe-x) + 32px)',
          fontFamily: 'Space Grotesk, sans-serif', fontSize: 12, color: '#9CA3AF',
        }}>
          End-to-end encrypted · Zero identity required
        </div>
      </div>
    </ScaleToFit>
  )
}
