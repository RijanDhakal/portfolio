import { Calendar, MapPin } from 'lucide-react'

import { experienceData } from '@/lib/experience'

export function About() {
    return (
        <section id="experience" className="relative w-full py-16">
            {/* Section Title */}
            <div className="mb-20 text-center">
                <h2 className="font-archivo-black font-urbanist text-4xl font-light tracking-wide text-white md:text-5xl">
                    About 
                </h2>
            </div>

            {/* Horizontal Timeline */}
            <div className="relative mx-auto max-w-9xl px-8 font-urbanist">
                {/* The timeline row: cards above, line, cards below */}
                <div className="relative">
                    {/* ── TOP ROW (even-indexed: 0, 2, 4) ── */}
                    <div className="mb-6 flex items-end">
                        {experienceData.map((item, index) => (
                            <div key={index} className="relative flex-1 px-2">
                                {index % 2 === 0 ? (
                                    <TimelineCard item={item} position="top" />
                                ) : (
                                    /* invisible spacer keeps grid alignment */
                                    <div className="pointer-events-none invisible">
                                        <TimelineCard item={item} position="top" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ── CONNECTING STEMS (top cards → dots) ── */}
                    <div className="pointer-events-none absolute left-0 right-0 flex" style={{ top: 'calc(50% - 14px)' }}>
                        {experienceData.map((_, index) => (
                            <div key={index} className="relative flex flex-1 justify-center px-2">
                                {index % 2 === 0 && (
                                    <div className="absolute bottom-0 h-6 w-px bg-gradient-to-b from-white/10 to-white/30" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ── HORIZONTAL LINE + DOTS ── */}
                    <div className="relative flex items-center">
                        {/* line behind the dots */}
                        <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-white/5 via-white/25 to-white/5" />

                        {experienceData.map((_, index) => (
                            <div key={index} className="relative z-10 flex flex-1 justify-center px-2">
                                {/* outer ring */}
                                <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white/30 bg-[#0d1117] transition-all duration-300 hover:border-white/60 hover:shadow-[0_0_14px_rgba(255,255,255,0.15)]">
                                    {/* inner dot */}
                                    <div className="h-2 w-2 rounded-full bg-white/70" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── CONNECTING STEMS (dots → bottom cards) ── */}
                    <div className="pointer-events-none absolute left-0 right-0 flex" style={{ top: 'calc(50% + 14px)' }}>
                        {experienceData.map((_, index) => (
                            <div key={index} className="relative flex flex-1 justify-center px-2">
                                {index % 2 !== 0 && (
                                    <div className="absolute top-0 h-6 w-px bg-gradient-to-b from-white/30 to-white/10" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ── BOTTOM ROW (odd-indexed: 1, 3) ── */}
                    <div className="mt-6 flex items-start">
                        {experienceData.map((item, index) => (
                            <div key={index} className="relative flex-1 px-2">
                                {index % 2 !== 0 ? (
                                    <TimelineCard item={item} position="bottom" />
                                ) : (
                                    <div className="pointer-events-none invisible">
                                        <TimelineCard item={item} position="bottom" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}


interface TimelineCardProps {
    item: {
        title: string
        role: string
        period: string
        location: string
    }
    position: 'top' | 'bottom'
}

function TimelineCard({ item, position }: TimelineCardProps) {
    return (
        <div
            className={`group rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/15 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(255,255,255,0.04)] ${
                position === 'top' ? 'origin-bottom' : 'origin-top'
            }`}
        >
            {/* Title + Role */}
            <h3 className="text-[13px] font-semibold leading-snug text-white/90 transition-colors group-hover:text-white">
                {item.title}
                {item.role && (
                    <>
                        {' - '}
                        <span className="text-white/60">{item.role}</span>
                    </>
                )}
            </h3>

            {/* Period */}
            <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-white/40">
                <Calendar className="h-3 w-3 flex-shrink-0" />
                <span>{item.period}</span>
            </div>

            {/* Location */}
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-white/40">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span>Location: {item.location}</span>
            </div>
        </div>
    )
}