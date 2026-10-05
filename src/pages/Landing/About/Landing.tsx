import { ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DottedLine } from '@/components/ui/dotted-line'
import { achivements, backgroundUrl, highlights, siteConfig } from '@/lib/site'

export function Landing() {
    return (
        <section className="font-urbanist">
            <DottedLine orientation="vertical" top={0} left={40} right={0} bottom={0} />
            <DottedLine orientation="vertical" top={0} left={48} right={0} bottom={0} />

            <div className="relative h-[calc(100vh-76px)] w-full overflow-hidden border-t border-t-zinc-400">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{
                        backgroundImage: `url(${backgroundUrl})`,
                        backgroundBlendMode: 'darken',
                    }}
                />

                <div className="relative z-10 h-full">
                    <div className="flex h-[calc(100%-148px)] max-w-9xl mx-auto px-4 gap-12">
                        <div className="flex h-full w-1/2 flex-col items-start justify-center space-y-1.5">
                            <div className='space-y-4' >
                                <div className='space-y-2' >
                                    <p>Hello, I AM</p>

                                    <h1
                                        className="font-archivo-black text-6xl text-transparent"
                                        style={{
                                            WebkitTextStroke: '1px white',
                                        }}
                                    >
                                        {siteConfig.name}
                                    </h1>

                                    <h3 className="font-archivo-black">{siteConfig.role}</h3>

                                    <p>
                                        Someone who is curious about,{' '}
                                        <span className="text-brand">{siteConfig.tagline}</span>
                                    </p>

                                    <p className="max-w-3/2">{siteConfig.bio}</p>
                                </div>
                                <div className="grid h-24 grid-cols-3 rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-6xl">
                                    {achivements.map((achivement) => (
                                        <div
                                            key={achivement.description}
                                            className="flex flex-col justify-center border-r border-white/10 px-6 last:border-r-0"
                                        >
                                            <h1 className="text-center text-4xl font-bold text-white">
                                                {achivement.duration}
                                            </h1>

                                            <p className="mt-2 text-center text-sm text-zinc-300">
                                                {achivement.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex w-full gap-4 pr-4">
                                    <Button
                                        size="lg"
                                        className="h-14 w-1/2 rounded-xl bg-deepBlue text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:cursor-pointer"
                                    >
                                        <span>Explore My Works</span>
                                        <ChevronRight className="ml-2 h-5 w-5 transition-transform duration-300" />
                                    </Button>

                                    <Button
                                        variant="ghost"
                                        size="lg"
                                        className="h-14 w-1/2 rounded-xl border-white/20  text-white backdrop-blur-md transition-all duration-300 hover:cursor-pointer"
                                    >
                                        <span>My Journey</span>
                                        <div className="ml-2 flex overflow-hidden">
                                            <ChevronRight className="-mr-2 h-5 w-5 transition-all duration-300" />
                                            <ChevronRight className="h-5 w-5 transition-all duration-300" />
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="h-full w-1/2">
                            {/* image circle and works */}
                        </div>
                    </div>
                    <div className="h-[148px] w-full relative flex gap-8 items-center justify-end pr-4">
                        {
                            highlights.map((highlight) => (
                                <div className='bg-[#0A0A0A] flex items-center gap-4 p-4 rounded-xl text-center' >
                                    <img className='h-16 w-16' src={highlight.icon} alt="" />
                                    <div>
                                        <h1 className='text-sm font-medium' >{highlight.title}</h1>
                                        <p className='text-xs text-zinc-500' >{highlight.description}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <DottedLine orientation='horizontal' rows={1} bottom={70} left={0} right={0} />
                <DottedLine orientation='horizontal' rows={1} bottom={75} left={0} right={0} />
            </div>
        </section>
    )
}