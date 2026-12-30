import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Product, ProductStatus } from "#/data/products";
import { mobileShot, webShot } from "#/lib/shots";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";

export const statusLabel: Record<ProductStatus, () => string> = {
	live: () => m.products_status_live(),
	launching: () => m.products_status_launching(),
	soon: () => m.product_status_soon(),
};

const statusDot: Record<ProductStatus, string> = {
	live: "bg-green",
	launching: "bg-amber-400",
	soon: "bg-muted",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
	return (
		<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium">
			<span className={cn("size-1.5 rounded-full", statusDot[status])} />
			{statusLabel[status]()}
		</span>
	);
}

/** A product as a card; the whole card opens the product's page on this site. */
export function ProductCard({
	product,
	wide = false,
	headingLevel = "h3",
}: {
	product: Product;
	wide?: boolean;
	headingLevel?: "h2" | "h3";
}) {
	const Heading = headingLevel;
	return (
		<article
			style={{ "--accent": product.accent } as CSSProperties}
			className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
		>
			<ProductVisual product={product} wide={wide} />

			<div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
				<div className="flex items-center justify-between gap-3 text-sm">
					<span className="text-muted">{product.category}</span>
					<StatusBadge status={product.status} />
				</div>

				<Heading className="text-2xl font-semibold tracking-[-0.02em]">
					<Link
						to="/produtos/$slug"
						params={{ slug: product.slug }}
						className="outline-none after:absolute after:inset-0 after:rounded-[28px] focus-visible:after:outline-2 focus-visible:after:outline-cyan"
					>
						{product.name}
					</Link>
				</Heading>

				<p className="text-pretty leading-relaxed text-muted">
					{product.description}
				</p>

				<div className="mt-auto flex items-center justify-between gap-4 pt-3 text-sm">
					<span className="font-semibold text-[color-mix(in_srgb,var(--accent)_70%,var(--or-ink))]">
						{product.tag}
					</span>
					<span
						aria-hidden
						className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-bg"
					>
						<ArrowUpRight size={16} />
					</span>
				</div>
			</div>
		</article>
	);
}

/** The product's own screens on a light of its brand colour. */
export function ProductVisual({
	product,
	wide,
}: {
	product: Product;
	wide: boolean;
}) {
	return (
		<div
			aria-hidden
			className={cn(
				"relative overflow-hidden border-b border-line bg-[radial-gradient(120%_90%_at_20%_0%,color-mix(in_srgb,var(--accent)_32%,transparent),transparent_65%)]",
				wide ? "aspect-[16/10]" : "aspect-[4/3]",
			)}
		>
			{product.web ? (
				<>
					<div className="absolute left-[7%] top-[11%] w-[108%] rounded-t-2xl border border-white/10 bg-[#0b141c] p-1.5 pb-0 shadow-2xl transition duration-700 group-hover:-translate-y-2">
						<div className="flex items-center gap-1 px-1.5 pb-1.5">
							<span className="size-1.5 rounded-full bg-white/25" />
							<span className="size-1.5 rounded-full bg-white/25" />
							<span className="size-1.5 rounded-full bg-white/25" />
						</div>
						<img
							{...webShot(product.web)}
							sizes="(min-width: 1024px) 520px, (min-width: 768px) 50vw, 100vw"
							alt=""
							width={1280}
							height={800}
							loading="lazy"
							className="aspect-[16/10] w-full rounded-t-[10px] object-cover object-top"
						/>
					</div>
					{product.mobile && (
						<Phone
							src={product.mobile}
							className={cn(
								"absolute bottom-[-30%] right-[6%] rotate-[4deg] transition duration-700 group-hover:-translate-y-4 group-hover:rotate-0",
								wide ? "w-[21%]" : "w-[30%]",
							)}
						/>
					)}
				</>
			) : product.mobile ? (
				<Phone
					src={product.mobile}
					className="absolute bottom-[-40%] left-1/2 w-[38%] -translate-x-1/2 transition duration-700 group-hover:-translate-y-4"
				/>
			) : (
				<div className="absolute inset-0 grid place-items-center">
					<span className="font-wordmark text-5xl text-ink/80">
						{product.name}
					</span>
				</div>
			)}
		</div>
	);
}

export function Phone({
	src,
	alt = "",
	className,
}: {
	src: string;
	alt?: string;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"rounded-[22px] bg-[#0b141c] p-1 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10",
				className,
			)}
		>
			<img
				{...mobileShot(src)}
				sizes="200px"
				alt={alt}
				width={420}
				height={840}
				loading="lazy"
				className="aspect-[1/2] w-full rounded-[18px] object-cover object-top"
			/>
		</div>
	);
}
