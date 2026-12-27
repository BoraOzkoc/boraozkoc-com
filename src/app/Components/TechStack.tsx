'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { shuffled } from '../shuffled';
import { techStack } from '../techStack';
import CardBack from './CardBack';

const STAGGER_MS = 55;
const EASE = 'cubic-bezier(0.2, 0.9, 0.3, 1)';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Point = { x: number; y: number };

// Offsets ignore transforms, so positions stay right even if a card is still moving.
const positionOf = (el: HTMLElement): Point => ({ x: el.offsetLeft, y: el.offsetTop });

/** Moves every card through the pile in the middle of the table and turns it face up. */
function deal(table: HTMLElement, from?: Map<string, Point>) {
	const cards = [...table.querySelectorAll<HTMLElement>('[data-tool]')];
	cards.forEach((card, index) => {
		const to = positionOf(card);
		const tilt = ((index * 7) % 17) - 8;
		const pile = `translate(${(table.clientWidth - card.offsetWidth) / 2 - to.x}px, ${
			(table.clientHeight - card.offsetHeight) / 2 - to.y
		}px) rotate(${tilt}deg)`;
		const start = from?.get(card.dataset.tool!);
		const delay = index * STAGGER_MS;
		const inner = card.firstElementChild!;

		if (start) {
			const back = `translate(${start.x - to.x}px, ${start.y - to.y}px)`;
			const timing = { duration: 1150 + delay, easing: 'ease-in-out', fill: 'backwards' as const };
			const gathered = 450 / timing.duration;
			const leaving = (500 + delay) / timing.duration;
			card.animate(
				[
					{ transform: back, easing: EASE },
					{ transform: pile, offset: gathered },
					{ transform: pile, offset: leaving, easing: EASE },
					{ transform: 'none' }
				],
				timing
			);
			inner.animate(
				[
					{ transform: 'rotateY(0deg)' },
					{ transform: 'rotateY(180deg)', offset: gathered },
					{ transform: 'rotateY(180deg)', offset: leaving },
					{ transform: 'rotateY(360deg)' }
				],
				timing
			);
		} else {
			const timing = { duration: 700, delay, easing: EASE, fill: 'backwards' as const };
			card.animate([{ transform: pile }, { transform: 'none' }], timing);
			inner.animate([{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(360deg)' }], timing);
		}
	});
}

export default function TechStack() {
	const [tools, setTools] = useState(techStack);
	const [waiting, setWaiting] = useState(false);
	const table = useRef<HTMLUListElement>(null);
	const before = useRef<Map<string, Point> | null>(null);

	// Deal the cards each time the table scrolls into view.
	useEffect(() => {
		const el = table.current;
		if (!el || reducedMotion()) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio >= 0.25) {
					if (el.dataset.waiting === 'true') deal(el);
					setWaiting(false);
				} else if (!entry.isIntersecting) {
					setWaiting(true);
				}
			},
			{ threshold: [0, 0.25] }
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useLayoutEffect(() => {
		if (table.current && before.current) deal(table.current, before.current);
		before.current = null;
	}, [tools]);

	function shuffle() {
		if (table.current && !reducedMotion()) {
			before.current = new Map(
				[...table.current.querySelectorAll<HTMLElement>('[data-tool]')].map((card) => [
					card.dataset.tool!,
					positionOf(card)
				])
			);
		}
		setTools(shuffled);
	}

	return (
		<section
			id="tech-stack"
			data-section="tech_stack"
			className="bg-hero text-hero-ink overflow-hidden"
		>
			<div className="shell py-20 lg:py-28">
				<div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
					<div>
						<h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
							Tech stack
						</h2>
						<p className="mt-5 max-w-[44ch] text-xl leading-snug">
							What I use to build for the web, for games and for iPhone.
						</p>
					</div>
					<button
						type="button"
						data-track="shuffle_deck"
						onClick={shuffle}
						className="bg-card text-ink hover:bg-found cursor-pointer rounded-full px-6 py-3 font-semibold"
					>
						Shuffle the deck
					</button>
				</div>

				<ul
					ref={table}
					data-waiting={waiting}
					className="tool-table relative mt-12 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6"
				>
					{tools.map(({ name, area, icon: Icon, color }) => (
						<li key={name} data-tool={name} className="tool-card">
							<div className="tool-card-inner">
								<div className="playing-card-face text-ink flex flex-col items-center justify-center bg-white p-2 text-center">
									<Icon
										aria-hidden="true"
										color={color}
										className="tool-icon mb-3 size-12 sm:size-16"
									/>
									<span className="leading-tight font-bold">{name}</span>
									<span className="text-ink/75 text-sm">{area}</span>
								</div>
								<div className="playing-card-face playing-card-back">
									<CardBack />
								</div>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
