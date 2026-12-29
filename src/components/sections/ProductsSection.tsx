import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { BrandMark } from "#/components/brand/BrandMark";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProducts, type Product, type ProductStatus } from "#/data/products";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const statusLabel: Record<ProductStatus, () => string> = {
	live: () => m.products_status_live(),
	launching: () => m.products_status_launching(),
	soon: () => m.product_status_soon(),
};

const statusDot: Record<ProductStatus, string> = {
	live: "bg-green",
	launching: "bg-amber-400",
	soon: "bg-muted",
};

export function ProductsSection() {
	const products = getProducts(getLocale());
	const shown = products.filter((p) => p.web || p.mobile);
	const next = products.filter((p) => !p.web && !p.mobile);
	const live = products.filter((p) => p.status === "live").length;

	return (
		<section
			id="produtos"
			aria-labelledby="produtos-title"
			className="mx-auto max-w-6xl space-y-14 px-4 py-28 md:px-8 md:py-36"
		>
			<Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
				<SectionTitle
					id="produtos-title"
					eyebrow={m.products_eyebrow()}
					title={
						<>
							{m.products_title_1()}{" "}
							<span className="text-accent-gradient">
								{m.products_title_2()}
							</span>
						</>
					}
					text={m.products_description()}
				/>
				<dl className="flex shrink-0 gap-8 text-sm text-muted">
					<div>
						<dt className="sr-only">{m.products_eyebrow()}</dt>
						<dd className="text-4xl font-semibold tracking-tight text-ink">
							{products.length}
						</dd>
						<dd>{m.products_stat_total()}</dd>
					</div>
					<div>
						<dt className="sr-only">{m.products_status_live()}</dt>
						<dd className="text-4xl font-semibold tracking-tight text-ink">
							{live}
						</dd>
						<dd>{m.products_stat_live()}</dd>
					</div>
				</dl>
			</Reveal>

			<ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
				{shown.map((product, i) => (
					<li
						key={product.slug}
						className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2")}
					>
						<Reveal className="h-full" delay={(i % 3) * 80}>
							<ProductCard product={product} wide={i < 2} />
						</Reveal>
					</li>
				))}
			</ul>

			{/* What is still being built, and an open door for the next one. */}
			<Reveal>
				<div className="relative flex flex-col gap-8 overflow-hidden rounded-[28px] border border-dashed border-line-strong p-8 md:flex-row md:items-center md:justify-between md:p-10">
					<div className="space-y-3">
						<p className="inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
							<span className="size-1.5 animate-pulse rounded-full bg-green" />
							{m.upcoming_badge()}
						</p>
						<h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
							{m.upcoming_title()}
						</h3>
						<p className="max-w-xl text-muted">{m.upcoming_description()}</p>
						{next.length > 0 && (
							<ul className="flex flex-wrap gap-2 pt-2">
								{next.map((p) => (
									<li
										key={p.slug}
										className="rounded-full border border-line px-3 py-1 text-sm"
									>
										<span className="font-semibold">{p.name}</span>
										<span className="text-muted"> · {p.category}</span>
									</li>
								))}
							</ul>
						)}
					</div>
					<GlassButton asChild size="lg" icon={<ArrowRight aria-hidden />}>
						<a href="#contacto">{m.upcoming_cta()}</a>
					</GlassButton>
					<BrandMark className="pointer-events-none absolute -right-10 -bottom-16 size-56 text-line-strong opacity-50" />
				</div>
			</Reveal>

			<p className="text-center text-sm text-muted">{m.products_foot()}</p>
		</section>
	);
}

function ProductCard({ product, wide }: { product: Product; wide: boolean }) {
	const style = { "--accent": product.accent } as CSSProperties;

	return (
		<article
			style={style}
			className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
		>
			<ProductVisual product={product} wide={wide} />

			<div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
				<div className="flex items-center justify-between gap-3 text-sm">
					<span className="text-muted">{product.category}</span>
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium">
						<span
							className={cn("size-1.5 rounded-full", statusDot[product.status])}
						/>
						{statusLabel[product.status]()}
					</span>
				</div>

				<h3 className="text-2xl font-semibold tracking-[-0.02em]">
					{product.href ? (
						<a
							href={product.href}
							target="_blank"
							rel="noreferrer"
							aria-label={m.product_aria_visit({ name: product.name })}
							className="outline-none after:absolute after:inset-0 after:rounded-[28px] focus-visible:after:outline-2 focus-visible:after:outline-cyan"
						>
							{product.name}
						</a>
					) : (
						product.name
					)}
				</h3>

				<p className="text-pretty leading-relaxed text-muted">
					{product.description}
				</p>

				<div className="mt-auto flex items-center justify-between gap-4 pt-3 text-sm">
					<span className="font-semibold text-[color-mix(in_srgb,var(--accent)_70%,var(--or-ink))]">
						{product.tag}
					</span>
					{product.href && (
						<span
							aria-hidden
							className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-bg"
						>
							<ArrowUpRight size={16} />
						</span>
					)}
				</div>
			</div>
		</article>
	);
}

/** The product's own screens on a light of its brand colour. */
function ProductVisual({ product, wide }: { product: Product; wide: boolean }) {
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
							src={product.web}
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
			) : null}
		</div>
	);
}

function Phone({ src, className }: { src: string; className?: string }) {
	return (
		<div
			className={cn(
				"rounded-[22px] bg-[#0b141c] p-1 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10",
				className,
			)}
		>
			<img
				src={src}
				alt=""
				width={420}
				height={840}
				loading="lazy"
				className="aspect-[1/2] w-full rounded-[18px] object-cover object-top"
			/>
		</div>
	);
}
