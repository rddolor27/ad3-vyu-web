import { type JSX, type KeyboardEvent, useId, useRef, useState } from 'react'

export interface TourShot {
	id: string
	label: string
	caption: string
	alt: string
	src: string
	srcSet: string
	width: number
	height: number
	/** Where this view's tab sits in the screenshot's own tab bar, in percent of the image width. */
	hotspot: { left: number; width: number }
}

interface WindowTourProps {
	shots: TourShot[]
	sizes: string
	note: string
}

const KEYS = new Set(['ArrowRight', 'ArrowLeft', 'Home', 'End'])

const SQUARES: ReadonlyArray<readonly [number, number, string]> = [
	[163, 163, '#f85149'],
	[307, 163, '#f85149'],
	[187, 211, '#d29922'],
	[283, 211, '#d29922'],
	[211, 259, '#3fb950'],
	[259, 259, '#3fb950'],
	[235, 307, '#4c8dff'],
]

export const WindowTour = ({
	shots,
	sizes,
	note,
}: WindowTourProps): JSX.Element => {
	const [active, setActive] = useState(0)
	const baseId = useId()
	const tabs = useRef<Array<HTMLButtonElement | null>>([])
	const current = shots[active] ?? shots[0]

	const focusTab = (index: number): void => {
		setActive(index)
		tabs.current[index]?.focus()
	}

	const onKeyDown = (
		event: KeyboardEvent<HTMLButtonElement>,
		index: number,
	): void => {
		if (!KEYS.has(event.key)) return
		event.preventDefault()
		const last = shots.length - 1
		if (event.key === 'Home') focusTab(0)
		else if (event.key === 'End') focusTab(last)
		else if (event.key === 'ArrowRight')
			focusTab(index === last ? 0 : index + 1)
		else focusTab(index === 0 ? last : index - 1)
	}

	return (
		<figure className='tour'>
			<div className='tour-frame'>
				<div className='tour-titlebar' aria-hidden='true'>
					<svg viewBox='0 0 512 512' width='16' height='16'>
						<rect
							width='512'
							height='512'
							rx='112'
							fill='#111317'
						/>
						<rect
							x='104'
							y='104'
							width='304'
							height='304'
							rx='56'
							fill='none'
							stroke='#f2f4f7'
							strokeWidth='26'
						/>
						{SQUARES.map(([x, y, fill]) => (
							<rect
								key={`${x}-${y}`}
								x={x}
								y={y}
								width='42'
								height='42'
								rx='9'
								fill={fill}
							/>
						))}
					</svg>
					<span>ad3.vyu</span>
					<span className='tour-caption-buttons'>
						<svg viewBox='0 0 10 10' width='10' height='10'>
							<path d='M0 5h10' />
						</svg>
						<svg viewBox='0 0 10 10' width='10' height='10'>
							<rect x='0.5' y='0.5' width='9' height='9' rx='1' />
						</svg>
						<svg viewBox='0 0 10 10' width='10' height='10'>
							<path d='M0.5 0.5l9 9M9.5 0.5l-9 9' />
						</svg>
					</span>
				</div>
				<div
					className='tour-screen'
					style={{
						aspectRatio: `${current?.width ?? 16} / ${current?.height ?? 10}`,
					}}
				>
					{shots.map((shot, index) => (
						<img
							key={shot.id}
							className='tour-shot'
							data-active={index === active}
							src={shot.src}
							srcSet={shot.srcSet}
							sizes={sizes}
							width={shot.width}
							height={shot.height}
							alt={index === active ? shot.alt : ''}
							aria-hidden={index === active ? undefined : true}
							loading={index === 0 ? 'eager' : 'lazy'}
							fetchPriority={index === 0 ? 'high' : 'low'}
							decoding='async'
						/>
					))}
					{shots.map((shot, index) => (
						<button
							key={shot.id}
							type='button'
							className='tour-hotspot'
							data-active={index === active}
							style={{
								left: `${shot.hotspot.left}%`,
								width: `${shot.hotspot.width}%`,
							}}
							tabIndex={-1}
							aria-hidden='true'
							onClick={(): void => setActive(index)}
						/>
					))}
				</div>
			</div>
			<figcaption className='tour-legend'>
				<div
					className='tour-tabs'
					role='tablist'
					aria-label='Views of the ad3.vyu window'
				>
					{shots.map((shot, index) => (
						<button
							key={shot.id}
							ref={(el): void => {
								tabs.current[index] = el
							}}
							type='button'
							role='tab'
							id={`${baseId}-tab-${shot.id}`}
							aria-selected={index === active}
							aria-controls={`${baseId}-panel`}
							tabIndex={index === active ? 0 : -1}
							onClick={(): void => setActive(index)}
							onKeyDown={(event): void => onKeyDown(event, index)}
						>
							{shot.label}
						</button>
					))}
				</div>
				<p
					className='tour-text'
					id={`${baseId}-panel`}
					role='tabpanel'
					aria-labelledby={`${baseId}-tab-${current?.id ?? ''}`}
					aria-live='polite'
				>
					{current?.caption}
				</p>
				<p className='tour-note'>{note}</p>
			</figcaption>
		</figure>
	)
}
