import { useMemo, useState } from 'react';

const initialReviews = [
	{ id: 1, name: 'Anita', rating: 5, text: 'Beautiful trip plan and very helpful details.' },
	{ id: 2, name: 'Ravi', rating: 4, text: 'Clear layout and easy to follow.' },
];

function Star({ filled, onClick, onHover, label }) {
	return (
		<button
			type="button"
			onClick={onClick}
			onMouseEnter={onHover}
			aria-label={label}
			className={`text-2xl transition-transform duration-150 hover:scale-110 ${filled ? 'text-yellow-500' : 'text-slate-300'}`}
		>
			★
		</button>
	);
}

export default function Reviews() {
	const [reviews, setReviews] = useState(initialReviews);
	const [name, setName] = useState('');
	const [reviewText, setReviewText] = useState('');
	const [rating, setRating] = useState(0);
	const [hoverRating, setHoverRating] = useState(0);

	const averageRating = useMemo(() => {
		if (!reviews.length) {
			return 0;
		}

		const total = reviews.reduce((sum, review) => sum + review.rating, 0);
		return total / reviews.length;
	}, [reviews]);

	const handleSubmit = (event) => {
		event.preventDefault();

		const trimmedText = reviewText.trim();
		if (!trimmedText || rating === 0) {
			return;
		}

		setReviews((currentReviews) => [
			{
				id: Date.now(),
				name: name.trim() || 'Guest',
				rating,
				text: trimmedText,
			},
			...currentReviews,
		]);

		setName('');
		setReviewText('');
		setRating(0);
		setHoverRating(0);
	};

	return (
		<section className="theme-panel w-full p-5 sm:p-6 lg:p-8 shadow-[0_12px_32px_rgba(21,34,56,0.08)]">
			<div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
				<div className="max-w-xl">
					<p className="theme-badge inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
						Reviews
					</p>
					<h2 className="mt-4 text-2xl font-bold sm:text-3xl">Share your experience</h2>
					<p className="theme-text-muted mt-2 text-sm sm:text-base">
						Leave a quick note, pick a star rating, and see the average update as reviews come in.
					</p>

					<div className="mt-5 flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3">
						<div className="flex items-center gap-1" aria-label={`Average rating ${averageRating.toFixed(1)} out of 5`}>
							{Array.from({ length: 5 }, (_, index) => {
								const starValue = index + 1;
								return (
									<span key={starValue} className={starValue <= Math.round(averageRating) ? 'text-yellow-500' : 'text-slate-300'}>
										★
									</span>
								);
							})}
						</div>
						<div>
							<p className="text-lg font-bold leading-none">{averageRating.toFixed(1)}</p>
							<p className="theme-text-muted text-xs sm:text-sm">
								Average rating from {reviews.length} review{reviews.length === 1 ? '' : 's'}
							</p>
						</div>
					</div>
				</div>

				<form onSubmit={handleSubmit} className="w-full max-w-xl rounded-3xl border border-[var(--color-border)] bg-white/80 p-5 shadow-sm backdrop-blur-sm">
					<div className="space-y-4">
						<label className="block">
							<span className="mb-2 block text-sm font-semibold">Name</span>
							<input
								type="text"
								value={name}
								onChange={(event) => setName(event.target.value)}
								placeholder="Your name"
								className="w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
							/>
						</label>

						<label className="block">
							<span className="mb-2 block text-sm font-semibold">Your review</span>
							<textarea
								value={reviewText}
								onChange={(event) => setReviewText(event.target.value)}
								placeholder="Tell us what you liked about the trip..."
								rows={4}
								className="w-full resize-none rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
							/>
						</label>

						<div>
							<span className="mb-2 block text-sm font-semibold">Star rating</span>
							<div className="flex items-center gap-2" onMouseLeave={() => setHoverRating(0)}>
								{Array.from({ length: 5 }, (_, index) => {
									const starValue = index + 1;
									const activeRating = hoverRating || rating;
									return (
										<Star
											key={starValue}
											filled={starValue <= activeRating}
											onClick={() => setRating(starValue)}
											onHover={() => setHoverRating(starValue)}
											label={`Rate ${starValue} star${starValue === 1 ? '' : 's'}`}
										/>
									);
								})}
								<span className="theme-text-muted ml-1 text-sm">
									{(hoverRating || rating) > 0 ? `${hoverRating || rating}/5` : 'Select a rating'}
								</span>
							</div>
						</div>

						<button
							type="submit"
							disabled={!reviewText.trim() || rating === 0}
							className="theme-btn-primary w-full rounded-2xl px-4 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
						>
							Submit review
						</button>
					</div>
				</form>
			</div>

			<div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{reviews.map((review) => (
					<article key={review.id} className="rounded-3xl border border-[var(--color-border)] bg-white/75 p-5 shadow-sm">
						<div className="flex items-center justify-between gap-3">
							<div>
								<h3 className="text-base font-semibold">{review.name}</h3>
								<p className="theme-text-muted text-sm">{review.rating}/5 stars</p>
							</div>
							<div className="flex text-yellow-500" aria-label={`${review.rating} out of 5 stars`}>
								{Array.from({ length: 5 }, (_, index) => (
									<span key={index} className={index < review.rating ? 'text-yellow-500' : 'text-slate-300'}>
										★
									</span>
								))}
							</div>
						</div>
						<p className="theme-text-muted mt-4 text-sm leading-6">{review.text}</p>
					</article>
				))}
			</div>
		</section>
	);
}
