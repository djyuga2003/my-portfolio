'use client'

import { useState, useEffect } from "react"
import contributionData from "../data/contribution"

type ContributionDay = {
    date: string
    contributionCount: number
}

type Week = {
    contributionDays: ContributionDay[]
}

export default function GithubContributions() {
    const [hoveredDay, setHoveredDay] = useState < ContributionDay | null > (null)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isMobile, setIsMobile] = useState(true)

    // Track screen size for responsive offset calculation
    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 768) // 768px is the md breakpoint
        }

        checkScreenSize()
        window.addEventListener('resize', checkScreenSize)

        return () => window.removeEventListener('resize', checkScreenSize)
    }, [])

    // Use the imported data
    const weeks: Week[] = contributionData.data.user.contributionsCollection.contributionCalendar.weeks

    // Calculate total contributions
    const totalContributions = weeks.reduce((total, week) => {
        return total + week.contributionDays.reduce((weekTotal, day) => weekTotal + day.contributionCount, 0)
    }, 0)

    // Get color based on contribution count (GitHub's color scheme)
    const getColor = (count: number) => {
        if (count === 0) return 'bg-[#161b22]'
        if (count < 3) return 'bg-[#0e4429]'
        if (count < 6) return 'bg-[#006d32]'
        if (count < 9) return 'bg-[#26a641]'
        return 'bg-[#39d353]'
    }

    // Format date for tooltip
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

    // Get month labels
    const getMonthLabels = () => {
        const months: { name: string; offset: number }[] = []
        let currentMonth = ''

        weeks.forEach((week, weekIndex) => {
            const firstDay = week.contributionDays[0]
            if (firstDay) {
                const date = new Date(firstDay.date)
                const monthName = date.toLocaleDateString('en-US', { month: 'short' })

                if (monthName !== currentMonth) {
                    currentMonth = monthName
                    months.push({ name: monthName, offset: weekIndex })
                }
            }
        })

        return months
    }

    const monthLabels = getMonthLabels()

    const handleMouseMove = (e: React.MouseEvent, day: ContributionDay) => {
        setHoveredDay(day)
        setMousePosition({ x: e.clientX, y: e.clientY })
    }

    return (
        <div className="w-full max-w-5xl mx-auto rounded-md md:rounded-lg p-4 md:p-6 text-[#c9d1d9]">
            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4 md:mb-6 pb-3 text-center">
                Github Contributions
            </h1>

            {/* Header */}
            <div className="mb-3 md:mb-4">
                <h2 className="text-xs md:text-sm font-normal text-[#8b949e] m-0">
                    {totalContributions.toLocaleString()} contributions in the last year
                </h2>
            </div>

            {/* Calendar Wrapper */}
            <div className="relative overflow-x-auto scrollbar-thin scrollbar-track-[#161b22] scrollbar-thumb-[#30363d] hover:scrollbar-thumb-[#484f58] scrollbar-h-2 md:scrollbar-h-1.5">
                {/* Month labels */}
                <div className="relative h-5 md:h-[18px] mb-1 ml-[31px] md:ml-[25px] min-w-fit">
                    {monthLabels.map((month, index) => (
                        <span
                            key={index}
                            className="absolute text-[10px] md:text-xs text-[#8b949e]"
                            style={{ left: `${month.offset * (isMobile ? 18 : 22)}px` }}
                        >
                            {month.name}
                        </span>
                    ))}
                </div>

                {/* Calendar Content */}
                <div className="flex gap-1 min-w-fit">
                    {/* Day labels */}
                    <div className="flex flex-col justify-between pr-1 md:pr-2 h-[119px] md:h-[112px] lg:h-[126px]">
                        <span className="text-sm md:text-xs text-[#8b949e] h-[14px] md:h-[16px] lg:h-[18px] leading-[14px] md:leading-[16px] lg:leading-[18px]">Mon</span>
                        <span className="text-sm md:text-xs text-[#8b949e] h-[14px] md:h-[16px] lg:h-[18px] leading-[14px] md:leading-[16px] lg:leading-[18px] mt-[14px] md:mt-[16px] lg:mt-[18px]">Wed</span>
                        <span className="text-sm md:text-xs text-[#8b949e] h-[14px] md:h-[16px] lg:h-[18px] leading-[14px] md:leading-[16px] lg:leading-[18px] mt-[14px] md:mt-[16px] lg:mt-[18px]">Fri</span>
                    </div>

                    {/* Contribution grid */}
                    <div className="flex gap-[3px] md:gap-[3px] lg:gap-[3px] pb-1">
                        {weeks.map((week, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-[3px] md:gap-[3px] lg:gap-[3px]">
                                {week.contributionDays.map((day, dayIndex) => (
                                    <div
                                        key={dayIndex}
                                        className={`
                                            w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px]
                                            rounded-[2px] md:rounded-[3px]
                                            cursor-pointer
                                            transition-all duration-100 ease-in-out
                                            outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1
                                            hover:outline-[rgba(255,255,255,0.3)] hover:outline-offset-0
                                            hover:scale-110
                                            ${getColor(day.contributionCount)}
                                        `}
                                        onMouseEnter={(e) => handleMouseMove(e, day)}
                                        onMouseLeave={() => setHoveredDay(null)}
                                        onMouseMove={(e) => handleMouseMove(e, day)}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2 md:gap-3 mt-4 md:mt-5 justify-end">
                <span className="text-[#8b949e] text-sm md:text-base font-medium">Less</span>
                <div className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px] rounded-[2px] md:rounded-[3px] bg-[#161b22] outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1 hover:scale-110 transition-transform" />
                <div className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px] rounded-[2px] md:rounded-[3px] bg-[#0e4429] outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1 hover:scale-110 transition-transform" />
                <div className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px] rounded-[2px] md:rounded-[3px] bg-[#006d32] outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1 hover:scale-110 transition-transform" />
                <div className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px] rounded-[2px] md:rounded-[3px] bg-[#26a641] outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1 hover:scale-110 transition-transform" />
                <div className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] lg:w-[18px] lg:h-[18px] rounded-[2px] md:rounded-[3px] bg-[#39d353] outline outline-1 outline-[rgba(27,31,35,0.06)] -outline-offset-1 hover:scale-110 transition-transform" />
                <span className="text-[#8b949e] text-sm md:text-base font-medium">More</span>
            </div>

            {/* Tooltip */}
            {hoveredDay && (
                <div
                    className="fixed bg-[#1c2128] border border-[#30363d] rounded-md px-3 py-2 md:px-2.5 md:py-1.5 text-xs md:text-[11px] xs:text-[10px] text-[#c9d1d9] pointer-events-none z-[1000] whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.4)] max-w-[200px]"
                    style={{
                        left: `${mousePosition.x + 10}px`,
                        top: `${mousePosition.y - 40}px`
                    }}
                >
                    <strong className="text-white font-semibold">{hoveredDay.contributionCount} contributions</strong> on {formatDate(hoveredDay.date)}
                </div>
            )}
        </div>
    )
}