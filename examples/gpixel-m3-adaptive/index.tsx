import {
  Archive,
  Bookmark,
  Calendar,
  Check,
  FileText,
  Inbox,
  ListFilter,
  Mic,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
} from 'lucide-react'
import { Avatar, Check as KitCheck, Facepile, Stage } from '../../kit'
import './adaptive.css'

// MD-GPixel Material 3 Expressive Expanded Two-Pane Workspace specimen.
// Plum tonal palette, 88dp navigation rail + compose FAB, 320dp list pane
// with pill search and filter chips, 28px-radius detail sheet, squircle
// checklist, inline voice summary card + SVG waveform, and floating docked
// toolbar at the bottom.

const RAIL_ITEMS = [
  { label: 'Inbox', icon: Inbox, active: true, badge: '4' },
  { label: 'Briefs', icon: FileText },
  { label: 'Voice', icon: Mic },
  { label: 'Archive', icon: Archive },
]

const NOTES = [
  {
    title: 'Q4 Launch Synthesis',
    time: '10:24 AM',
    snippet: 'Voice recap + 4 sign-off tasks ready for final review',
    tag: 'Voice · 2m 18s',
    active: true,
  },
  {
    title: 'Adaptive Rail Audit',
    time: 'Yesterday',
    snippet: 'Expanded 840dp list-detail breakpoints verified on tablets',
  },
  {
    title: 'Plum Tonal Contrast',
    time: 'Dec 08',
    snippet: 'All surface containers pass 4.5:1 text contrast checks',
  },
  {
    title: 'Interview #14 Notes',
    time: 'Dec 06',
    snippet: 'Reviewers prefer inline audio playback inside the brief',
  },
  {
    title: 'Spring Motion Tokens',
    time: 'Dec 04',
    snippet: 'Spatial damping ratios aligned with expressive specs',
  },
]

const CHECKLIST = [
  { text: 'Lock expanded two-pane breakpoints at 840dp', owner: 'Mina', done: true },
  { text: 'Verify plum tonal contrast across light and dark roles', owner: 'Devon', done: true },
  { text: 'Attach voice summary transcript to release brief', owner: 'Mina', done: true },
  { text: 'Sign off floating toolbar keyboard focus order', owner: 'Due today', done: false, urgent: true },
]

const WAVE_BARS = [
  10, 18, 26, 14, 30, 22, 12, 28, 34, 20, 16, 26, 32, 18, 12, 24, 30, 22,
  16, 28, 20, 14, 24, 32, 18, 12, 22, 28, 34, 20, 14, 26, 18, 24, 30, 16,
  12, 22, 28, 18, 14, 24, 30, 20, 14, 22, 26, 16, 12, 18, 22, 14, 10, 14,
]

export default function GPixelM3Adaptive() {
  return (
    <Stage specimen width={1120} height={720} className="gma">
      {() => (
        <div className="gma-shell">
          {/* 88dp Material 3 Navigation Rail */}
          <nav className="gma-rail" aria-label="Workspace navigation">
            <div className="gma-fab" aria-label="Compose brief">
              <Plus size={24} strokeWidth={1.8} aria-hidden />
            </div>

            <div className="gma-rail-list">
              {RAIL_ITEMS.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gma-rail-item" data-active={item.active || undefined}>
                    <span className="gma-rail-slot">
                      <span className="gma-rail-pill">
                        <IconComp size={20} strokeWidth={1.6} aria-hidden />
                      </span>
                      {item.badge && <span className="gma-rail-badge">{item.badge}</span>}
                    </span>
                    <span className="gma-rail-label">{item.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="gma-spacer" />

            <Avatar name="Mina" size={36} tone="accent" />
          </nav>

          {/* 320dp List Pane */}
          <aside className="gma-list-pane" aria-label="Briefs list">
            <div className="gma-search">
              <Search size={18} strokeWidth={1.6} aria-hidden />
              <span className="gma-search-text">Search briefs &amp; notes</span>
              <div className="gma-spacer" />
              <ListFilter size={16} strokeWidth={1.6} aria-hidden />
            </div>

            <div className="gma-chips" role="group" aria-label="Filters">
              <span className="gma-chip" data-selected="">
                <Check size={14} strokeWidth={1.8} aria-hidden />
                <span>All</span>
              </span>
              <span className="gma-chip">Action items</span>
              <span className="gma-chip">Voice</span>
            </div>

            <div className="gma-notes">
              {NOTES.map((note) => (
                <article key={note.title} className="gma-note" data-active={note.active || undefined}>
                  <div className="gma-note-head">
                    <span className="gma-note-title">{note.title}</span>
                    <span className="gma-note-time">{note.time}</span>
                  </div>
                  <p className="gma-note-snippet">{note.snippet}</p>
                  {note.tag && (
                    <span className="gma-note-tag">
                      <Mic size={12} strokeWidth={1.8} aria-hidden />
                      <span>{note.tag}</span>
                    </span>
                  )}
                </article>
              ))}
            </div>
          </aside>

          {/* Detail Sheet (28px corners) */}
          <main className="gma-detail">
            <header className="gma-detail-top">
              <span className="gma-crumb">Design Systems · Q4 Briefs</span>
              <div className="gma-spacer" />
              <Facepile names={['Mina', 'Devon', 'Riku']} size={26} />
              <span className="gma-updated">Edited 12m ago</span>
            </header>

            <section className="gma-detail-hero">
              <h1 className="gma-detail-title">Q4 Launch Synthesis</h1>
              <p className="gma-detail-lead">
                Summary of the weekly critique with key decisions and remaining sign-off items ahead of code freeze.
              </p>
            </section>

            {/* Inline Voice Summary Card + Waveform */}
            <section className="gma-voice" aria-label="Voice summary playback">
              <span className="gma-play-sq" aria-hidden>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M8 5.6v12.8a1 1 0 0 0 1.52.85l10.2-6.4a1 1 0 0 0 0-1.7L9.52 4.75A1 1 0 0 0 8 5.6Z" fill="currentColor" />
                </svg>
              </span>

              <div className="gma-voice-mid">
                <div className="gma-voice-head">
                  <span className="gma-voice-title">Voice summary · Mina Park</span>
                  <div className="gma-spacer" />
                  <span className="gma-voice-time">1:18 / 2:18</span>
                  <span className="gma-voice-speed">1.25x</span>
                </div>
                <svg className="gma-waveform" viewBox="0 0 540 36" width="540" height="36" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Audio waveform at 58 percent">
                  {WAVE_BARS.map((bh, i) => {
                    const x = i * 10 + 3
                    const y = (36 - bh) / 2
                    const played = i < 31
                    return (
                      <rect
                        key={i}
                        x={x}
                        y={y}
                        width="4"
                        height={bh}
                        rx="2"
                        fill={played ? '#6d3c74' : '#cfc4d1'}
                      />
                    )
                  })}
                </svg>
              </div>
            </section>

            {/* Expressive Squircle Checklist */}
            <section className="gma-tasks" aria-label="Action items">
              <div className="gma-tasks-head">
                <h2 className="gma-tasks-title">Action items</h2>
                <span className="gma-tasks-count">3 of 4 complete</span>
              </div>
              <ul className="gma-task-list">
                {CHECKLIST.map((item) => (
                  <li key={item.text} className="gma-task-row" data-done={item.done || undefined}>
                    <span className="gma-sq-check" data-done={item.done || undefined}>
                      {item.done && <KitCheck on size={14} />}
                    </span>
                    <span className="gma-task-text">{item.text}</span>
                    <span className="gma-task-meta" data-urgent={item.urgent || undefined}>
                      {item.owner}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="gma-spacer" />

            {/* Floating Docked Toolbar */}
            <div className="gma-dock-wrap">
              <div className="gma-dock" role="toolbar" aria-label="Brief actions">
                <span className="gma-dock-icon" aria-hidden>
                  <Bookmark size={18} strokeWidth={1.6} />
                </span>
                <span className="gma-dock-icon" aria-hidden>
                  <Calendar size={18} strokeWidth={1.6} />
                </span>
                <span className="gma-dock-icon" aria-hidden>
                  <Archive size={18} strokeWidth={1.6} />
                </span>
                <span className="gma-dock-icon" aria-hidden>
                  <MoreHorizontal size={18} strokeWidth={1.6} />
                </span>
                <span className="gma-dock-sep" aria-hidden />
                <span className="gma-dock-cta">
                  <Share2 size={16} strokeWidth={1.7} aria-hidden />
                  <span>Share brief</span>
                </span>
              </div>
            </div>
          </main>
        </div>
      )}
    </Stage>
  )
}
