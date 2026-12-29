import {
	type SimpleIcon,
	siAndroid,
	siBetterauth,
	siBun,
	siClaude,
	siCloudflare,
	siDocker,
	siDrizzle,
	siExpo,
	siGit,
	siGithub,
	siGithubactions,
	siGo,
	siGrafana,
	siGsap,
	siHono,
	siIos,
	siLinux,
	siMaplibre,
	siNetlify,
	siNginx,
	siNodedotjs,
	siOpentelemetry,
	siPhp,
	siPostgresql,
	siPrometheus,
	siPwa,
	siReact,
	siRedis,
	siRust,
	siSqlite,
	siTailwindcss,
	siTypescript,
	siVercel,
	siVite,
	siZod,
} from "simple-icons";
import type { Locale } from "#/paraglide/runtime";

export type TechCategoryId =
	| "web"
	| "mobile"
	| "backend"
	| "data"
	| "ai"
	| "devops"
	| "monitoring";

export interface Tech {
	id: string;
	name: string;
	category: TechCategoryId;
	/** Brand logo from Simple Icons (CC0). Without one, a monogram is drawn. */
	icon?: SimpleIcon;
	/** Monogram for brands Simple Icons does not carry. */
	mono?: string;
	/** Brand colour for the monogram. */
	color?: string;
	/** What we use it for. */
	use: Record<Locale, string>;
}

export interface TechCategory {
	id: TechCategoryId;
	label: Record<Locale, string>;
	text: Record<Locale, string>;
}

export const techCategories: TechCategory[] = [
	{
		id: "web",
		label: { pt: "Web e interfaces", en: "Web and interfaces" },
		text: {
			pt: "Sites, aplicações web e PWA rápidos, acessíveis e prontos para os motores de busca.",
			en: "Fast, accessible websites, web apps and PWAs that search engines can read.",
		},
	},
	{
		id: "mobile",
		label: { pt: "Mobile", en: "Mobile" },
		text: {
			pt: "Uma base de código para Android e iOS, com a sensação de uma app nativa.",
			en: "One codebase for Android and iOS, with the feel of a native app.",
		},
	},
	{
		id: "backend",
		label: { pt: "Backend e APIs", en: "Backend and APIs" },
		text: {
			pt: "APIs tipadas de ponta a ponta, autenticação, pagamentos e tempo real.",
			en: "End-to-end typed APIs, authentication, payments and real time.",
		},
	},
	{
		id: "data",
		label: { pt: "Dados", en: "Data" },
		text: {
			pt: "Bases de dados relacionais, geográficas e em cache, também offline no telemóvel.",
			en: "Relational, geographic and cached data, offline on the phone too.",
		},
	},
	{
		id: "ai",
		label: { pt: "IA e LLM", en: "AI and LLMs" },
		text: {
			pt: "Agentes de IA no desenvolvimento e dentro dos produtos, sempre com revisão humana.",
			en: "AI agents in development and inside products, always with human review.",
		},
	},
	{
		id: "devops",
		label: { pt: "DevOps e infraestrutura", en: "DevOps and infrastructure" },
		text: {
			pt: "Contentores, integração contínua e publicação automática em cada alteração.",
			en: "Containers, continuous integration and automatic deploys on every change.",
		},
	},
	{
		id: "monitoring",
		label: { pt: "Monitorização", en: "Monitoring" },
		text: {
			pt: "Logs, métricas e traces para saber o que acontece em produção antes do utilizador.",
			en: "Logs, metrics and traces to know what happens in production before users do.",
		},
	},
];

export const techs: Tech[] = [
	// Web
	{
		id: "react",
		name: "React",
		category: "web",
		icon: siReact,
		use: { pt: "Interfaces web e mobile", en: "Web and mobile interfaces" },
	},
	{
		id: "typescript",
		name: "TypeScript",
		category: "web",
		icon: siTypescript,
		use: {
			pt: "Código tipado em todo o produto",
			en: "Typed code across the product",
		},
	},
	{
		id: "tanstack",
		name: "TanStack",
		category: "web",
		mono: "Ta",
		color: "#e8a33d",
		use: {
			pt: "Rotas, dados e renderização no servidor",
			en: "Routing, data and server rendering",
		},
	},
	{
		id: "vite",
		name: "Vite",
		category: "web",
		icon: siVite,
		use: {
			pt: "Builds rápidos e desenvolvimento ágil",
			en: "Fast builds and development",
		},
	},
	{
		id: "tailwindcss",
		name: "Tailwind CSS",
		category: "web",
		icon: siTailwindcss,
		use: { pt: "Design system consistente", en: "A consistent design system" },
	},
	{
		id: "gsap",
		name: "GSAP",
		category: "web",
		icon: siGsap,
		use: { pt: "Animações e interacções", en: "Animation and interaction" },
	},
	{
		id: "pwa",
		name: "PWA",
		category: "web",
		icon: siPwa,
		use: {
			pt: "Apps instaláveis a partir do browser",
			en: "Apps installed from the browser",
		},
	},
	// Mobile
	{
		id: "react-native",
		name: "React Native",
		category: "mobile",
		icon: siReact,
		use: {
			pt: "Apps nativas para Android e iOS",
			en: "Native apps for Android and iOS",
		},
	},
	{
		id: "expo",
		name: "Expo",
		category: "mobile",
		icon: siExpo,
		use: {
			pt: "Builds, actualizações e notificações",
			en: "Builds, updates and notifications",
		},
	},
	{
		id: "android",
		name: "Android",
		category: "mobile",
		icon: siAndroid,
		use: { pt: "Publicação na Google Play", en: "Publishing on Google Play" },
	},
	{
		id: "ios",
		name: "iOS",
		category: "mobile",
		icon: siIos,
		use: { pt: "Publicação na App Store", en: "Publishing on the App Store" },
	},
	{
		id: "maplibre",
		name: "MapLibre",
		category: "mobile",
		icon: siMaplibre,
		use: { pt: "Mapas e localização", en: "Maps and location" },
	},
	// Backend
	{
		id: "bun",
		name: "Bun",
		category: "backend",
		icon: siBun,
		use: { pt: "Servidores e scripts rápidos", en: "Fast servers and scripts" },
	},
	{
		id: "nodejs",
		name: "Node.js",
		category: "backend",
		icon: siNodedotjs,
		use: { pt: "Serviços e ferramentas", en: "Services and tooling" },
	},
	{
		id: "elysia",
		name: "Elysia",
		category: "backend",
		mono: "El",
		color: "#a855f7",
		use: { pt: "APIs HTTP tipadas", en: "Typed HTTP APIs" },
	},
	{
		id: "hono",
		name: "Hono",
		category: "backend",
		icon: siHono,
		use: {
			pt: "APIs leves na edge e em servidores",
			en: "Lightweight APIs on the edge and on servers",
		},
	},
	{
		id: "go",
		name: "Go",
		category: "backend",
		icon: siGo,
		use: {
			pt: "Serviços rápidos e concorrentes",
			en: "Fast, concurrent services",
		},
	},
	{
		id: "rust",
		name: "Rust",
		category: "backend",
		icon: siRust,
		use: {
			pt: "Código de alto desempenho e seguro",
			en: "High-performance, memory-safe code",
		},
	},
	{
		id: "php",
		name: "PHP",
		category: "backend",
		icon: siPhp,
		use: {
			pt: "Sites e sistemas web no servidor",
			en: "Server-side websites and web systems",
		},
	},

	{
		id: "zod",
		name: "Zod",
		category: "backend",
		icon: siZod,
		use: { pt: "Validação de dados", en: "Data validation" },
	},
	{
		id: "better-auth",
		name: "Better Auth",
		category: "backend",
		icon: siBetterauth,
		use: { pt: "Autenticação e sessões", en: "Authentication and sessions" },
	},
	{
		id: "livekit",
		name: "LiveKit",
		category: "backend",
		mono: "LK",
		color: "#1f8cf9",
		use: { pt: "Voz e vídeo em tempo real", en: "Real-time voice and video" },
	},
	// Data
	{
		id: "postgresql",
		name: "PostgreSQL",
		category: "data",
		icon: siPostgresql,
		use: { pt: "Base de dados principal", en: "Main database" },
	},
	{
		id: "postgis",
		name: "PostGIS",
		category: "data",
		mono: "GIS",
		color: "#336791",
		use: { pt: "Dados geográficos e rotas", en: "Geographic data and routing" },
	},
	{
		id: "redis",
		name: "Redis",
		category: "data",
		icon: siRedis,
		use: { pt: "Cache, filas e sessões", en: "Cache, queues and sessions" },
	},
	{
		id: "sqlite",
		name: "SQLite",
		category: "data",
		icon: siSqlite,
		use: { pt: "Dados offline no telemóvel", en: "Offline data on the phone" },
	},
	{
		id: "drizzle",
		name: "Drizzle ORM",
		category: "data",
		icon: siDrizzle,
		use: {
			pt: "Esquemas e migrações tipados",
			en: "Typed schemas and migrations",
		},
	},
	// AI
	{
		id: "claude-code",
		name: "Claude Code",
		category: "ai",
		icon: siClaude,
		use: {
			pt: "Agente de programação no dia a dia",
			en: "Everyday coding agent",
		},
	},
	{
		id: "codex",
		name: "Codex",
		category: "ai",
		mono: "Cx",
		color: "#10a37f",
		use: { pt: "Agente de código e revisão", en: "Coding and review agent" },
	},
	{
		id: "mastra",
		name: "Mastra",
		category: "ai",
		mono: "Ma",
		color: "#e11d48",
		use: {
			pt: "Agentes de IA dentro dos produtos",
			en: "AI agents inside products",
		},
	},
	// DevOps
	{
		id: "docker",
		name: "Docker",
		category: "devops",
		icon: siDocker,
		use: {
			pt: "Ambientes iguais do portátil à produção",
			en: "Same environment from laptop to production",
		},
	},
	{
		id: "github-actions",
		name: "GitHub Actions",
		category: "devops",
		icon: siGithubactions,
		use: {
			pt: "Testes e publicação automáticos",
			en: "Automatic tests and deploys",
		},
	},
	{
		id: "github",
		name: "GitHub",
		category: "devops",
		icon: siGithub,
		use: { pt: "Código, revisões e versões", en: "Code, reviews and releases" },
	},
	{
		id: "git",
		name: "Git",
		category: "devops",
		icon: siGit,
		use: { pt: "Histórico de cada alteração", en: "History of every change" },
	},
	{
		id: "linux",
		name: "Linux",
		category: "devops",
		icon: siLinux,
		use: { pt: "Servidores de produção", en: "Production servers" },
	},
	{
		id: "vps",
		name: "VPS",
		category: "devops",
		mono: "VPS",
		color: "#0f766e",
		use: {
			pt: "Servidores dedicados, com controlo total",
			en: "Dedicated servers, with full control",
		},
	},
	{
		id: "nginx",
		name: "Nginx",
		category: "devops",
		icon: siNginx,
		use: {
			pt: "Proxy reverso, HTTPS e cache",
			en: "Reverse proxy, HTTPS and caching",
		},
	},
	{
		id: "vercel",
		name: "Vercel",
		category: "devops",
		icon: siVercel,
		use: {
			pt: "Alojamento de sites e apps web",
			en: "Hosting for sites and web apps",
		},
	},
	{
		id: "netlify",
		name: "Netlify",
		category: "devops",
		icon: siNetlify,
		use: {
			pt: "Landing pages e sites estáticos",
			en: "Landing pages and static sites",
		},
	},
	{
		id: "cloudflare",
		name: "Cloudflare",
		category: "devops",
		icon: siCloudflare,
		use: { pt: "DNS, CDN e protecção", en: "DNS, CDN and protection" },
	},
	// Monitoring
	{
		id: "opentelemetry",
		name: "OpenTelemetry",
		category: "monitoring",
		icon: siOpentelemetry,
		use: {
			pt: "Traces, métricas e logs num padrão aberto",
			en: "Traces, metrics and logs on an open standard",
		},
	},
	{
		id: "grafana",
		name: "Grafana",
		category: "monitoring",
		icon: siGrafana,
		use: { pt: "Painéis e alertas", en: "Dashboards and alerts" },
	},
	{
		id: "prometheus",
		name: "Prometheus",
		category: "monitoring",
		icon: siPrometheus,
		use: { pt: "Métricas de serviços", en: "Service metrics" },
	},
];

export function techById(id: string) {
	return techs.find((t) => t.id === id);
}

export interface PipelineStep {
	id: string;
	title: Record<Locale, string>;
	text: Record<Locale, string>;
	tech: string[];
}

/** The path every change takes, from the editor to production. */
export const pipeline: PipelineStep[] = [
	{
		id: "code",
		title: { pt: "Código", en: "Code" },
		text: {
			pt: "Escrevemos em TypeScript, com agentes de IA como o Claude Code e o Codex ao lado.",
			en: "We write TypeScript, with AI agents such as Claude Code and Codex alongside.",
		},
		tech: ["typescript", "claude-code", "codex"],
	},
	{
		id: "review",
		title: { pt: "Revisão", en: "Review" },
		text: {
			pt: "Cada alteração é revista no GitHub, por pessoas e por agentes, antes de entrar.",
			en: "Every change is reviewed on GitHub, by people and by agents, before it lands.",
		},
		tech: ["github", "git", "claude-code"],
	},
	{
		id: "build",
		title: { pt: "Testes e build", en: "Tests and build" },
		text: {
			pt: "O GitHub Actions corre os testes e gera as builds em cada alteração.",
			en: "GitHub Actions runs the tests and produces the builds on every change.",
		},
		tech: ["github-actions", "bun", "docker"],
	},
	{
		id: "deploy",
		title: { pt: "Publicação", en: "Deploy" },
		text: {
			pt: "Publicação automática em VPS Linux com Nginx, em contentores ou na edge, sempre com HTTPS.",
			en: "Automatic deploys to Linux VPS with Nginx, to containers or to the edge, always with HTTPS.",
		},
		tech: ["docker", "linux", "nginx", "vercel"],
	},
	{
		id: "monitor",
		title: { pt: "Monitorização", en: "Monitoring" },
		text: {
			pt: "Logs, métricas e traces com alertas, para agir antes de o utilizador notar.",
			en: "Logs, metrics and traces with alerts, to act before users notice.",
		},
		tech: ["opentelemetry", "grafana", "prometheus"],
	},
];
