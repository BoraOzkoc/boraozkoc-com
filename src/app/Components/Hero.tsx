'use client';

import Image from 'next/image';
import { useEffect, useReducer } from 'react';
import { openEvent, track } from '../analytics';
import { projects } from '../projects';
import { shuffled } from '../shuffled';
import CardBack from './CardBack';

const PEEK_MS = 2600;
const MISMATCH_MS = 1000;

// The first deal is fixed so the server and the browser render the same board.
const FIRST_DEAL = [0, 3, 4, 1, 5, 2, 1, 4, 2, 0, 3, 5];

type State = {
	deal: number[];
	peeking: boolean;
	open: number[];
	found: number[];
	turns: number;
};

type Action =
	| { type: 'deal'; deal: number[] }
	| { type: 'endPeek' }
	| { type: 'turnBack' }
	| { type: 'flip'; card: number };

const newGame = (deal: number[]): State => ({
	deal,
	peeking: true,
	open: [],
	found: [],
	turns: 0
});

function reducer(state: State, action: Action): State {
	switch (action.type) {
		case 'deal':
			return newGame(action.deal);
		case 'endPeek':
			return { ...state, peeking: false };
		case 'turnBack':
			return { ...state, open: [] };
		case 'flip': {
			const { deal, found } = state;
			const project = deal[action.card];
			// A third click turns the last mismatch back straight away instead of blocking the player.
			const open = state.open.length === 2 ? [] : state.open;

			if (found.includes(project) || open.includes(action.card)) return state;
			if (open.length === 0) return { ...state, peeking: false, open: [action.card] };

			const turns = state.turns + 1;
			if (deal[open[0]] === project) {
				return { ...state, open: [], found: [...found, project], turns };
			}
			return { ...state, open: [...open, action.card], turns };
		}
	}
}

export default function Hero() {
	const [state, dispatch] = useReducer(reducer, FIRST_DEAL, newGame);
	const { deal, peeking, open, found, turns } = state;

	useEffect(() => {
		if (!peeking) return;
		const timer = setTimeout(() => dispatch({ type: 'endPeek' }), PEEK_MS);
		return () => clearTimeout(timer);
	}, [peeking, deal]);

	useEffect(() => {
		if (open.length < 2) return;
		const timer = setTimeout(() => dispatch({ type: 'turnBack' }), MISMATCH_MS);
		return () => clearTimeout(timer);
	}, [open]);

	const latest = found.length > 0 ? projects[found[found.length - 1]] : null;
	const finished = found.length === projects.length;

	useEffect(() => {
		if (finished) track('game_finish', { turns });
	}, [finished, turns]);

	return (
		<header data-section="hero" className="bg-hero text-hero-ink">
			<nav
				aria-label="Main"
				className="shell flex items-center justify-end gap-4 py-5 text-base sm:gap-6 sm:text-lg"
			>
				<a href="#projects" data-track="nav_projects" className="text-link">
					Projects
				</a>
				<a href="#tech-stack" data-track="nav_tech_stack" className="text-link">
					Tech stack
				</a>
				<a href="#about" data-track="nav_about" className="text-link">
					About
				</a>
				<a href="#contact" data-track="nav_contact" className="text-link">
					Contact
				</a>
			</nav>

			<div className="shell grid gap-x-14 gap-y-8 pt-4 pb-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_auto_1fr] lg:pb-16">
				<h1 className="text-[clamp(3.25rem,6.6vw,5.75rem)] leading-[1.04] font-extrabold tracking-[-0.025em]">
					Hi, I’m <span className="block">Bora Özkoç</span>
				</h1>
				<p className="max-w-[38ch] text-xl leading-snug">
					I’m a software developer adapting to the AI era, with a background in games, mobile and
					the web.
				</p>

				<div className="board grid grid-cols-4 gap-2 sm:gap-3 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:w-[min(52vw,max(22rem,100svh-9rem),40rem)]">
					{deal.map((projectIndex, card) => {
						const project = projects[projectIndex];
						const isFound = found.includes(projectIndex);
						const isUp = peeking || isFound || open.includes(card);
						return (
							<button
								key={card}
								type="button"
								className="playing-card"
								data-up={isUp}
								aria-label={`Card ${card + 1}, ${isUp ? project.name : 'face down'}`}
								aria-disabled={isFound}
								onClick={() => {
									if (turns === 0 && open.length === 0) track('game_start');
									dispatch({ type: 'flip', card });
								}}
							>
								<span
									className="playing-card-inner"
									style={{
										transitionDelay: turns === 0 && open.length === 0 ? `${card * 45}ms` : '0ms'
									}}
								>
									<span
										className={`playing-card-face text-ink flex flex-col p-[6%] ${isFound ? 'bg-found' : 'bg-white'}`}
									>
										<span className="relative block flex-1 overflow-hidden rounded-[5%]">
											<Image
												src={project.cardImage}
												alt=""
												fill
												sizes="(min-width: 1024px) 160px, 25vw"
												className="object-cover"
												loading="eager"
											/>
										</span>
										<span className="hidden pt-1.5 text-center text-xs leading-tight font-semibold sm:block">
											{project.name}
										</span>
									</span>
									<span className="playing-card-face playing-card-back">
										<CardBack />
									</span>
								</span>
							</button>
						);
					})}
				</div>

				<div className="min-h-48 max-w-[38ch] lg:self-end" aria-live="polite">
					{latest ? (
						<>
							<h2 className="text-3xl leading-tight font-bold">{latest.name}</h2>
							<p className="mt-2">{latest.description}</p>
							<p className="mt-4">
								<a
									href={latest.href}
									data-track={openEvent(latest.id)}
									target="_blank"
									rel="noopener noreferrer"
									className="text-link"
								>
									{latest.linkLabel}
								</a>
							</p>
							<p className="mt-4">
								{finished
									? `You found all six in ${turns} turns.`
									: `${found.length} of 6 found in ${turns} ${turns === 1 ? 'turn' : 'turns'}.`}
							</p>
							{finished && (
								<button
									type="button"
									data-track="game_restart"
									onClick={() => dispatch({ type: 'deal', deal: shuffled(deal) })}
									className="bg-card text-ink hover:bg-found mt-4 cursor-pointer rounded-full px-6 py-3 font-semibold"
								>
									Shuffle and play again
								</button>
							)}
						</>
					) : (
						<>
							<p className="text-2xl leading-snug font-medium">
								Twelve cards, six projects. Match a pair to open the project.
							</p>
							<p className="mt-4">
								In a hurry?{' '}
								<a href="#projects" data-track="see_all_projects" className="text-link">
									See them all in a list
								</a>
							</p>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
