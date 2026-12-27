export type MetricKey = "CLS" | "FCP" | "LCP" | "INP" | "TTFB" | "RTT";

export const CORE_WEB_VITALS: MetricKey[] = ["LCP", "CLS", "INP"];

export const METRIC_KEYS: MetricKey[] = [
	"LCP",
	"CLS",
	"INP",
	"TTFB",
	"FCP",
	"RTT",
];

export const TABLE_METRIC_KEYS: MetricKey[] = [
	"LCP",
	"CLS",
	"INP",
	"TTFB",
	"FCP",
];

// kruk 0.6.0+ experimental CWV variants that include soft navigations;
// same shape and thresholds as their stable counterparts, present in
// responses only when the experimental flag was sent (FCP-SN arrived in 0.8.0)
export type SoftnavMetricKey = "LCP-SN" | "CLS-SN" | "INP-SN" | "FCP-SN";

export const SOFTNAV_METRIC_KEYS: SoftnavMetricKey[] = [
	"LCP-SN",
	"CLS-SN",
	"INP-SN",
	"FCP-SN",
];

export type DisplayMetricKey = MetricKey | SoftnavMetricKey;

// classic 6 plus the soft-navigation variants; SN sections and table columns
// stay hidden until the API returns data for them
export const DISPLAY_METRIC_KEYS: DisplayMetricKey[] = [
	...METRIC_KEYS,
	...SOFTNAV_METRIC_KEYS,
];

export const FORM_FACTORS = [
	"ALL_FORM_FACTORS",
	"PHONE",
	"DESKTOP",
	"TABLET",
] as const;
export type FormFactor = (typeof FORM_FACTORS)[number];

export const VALID_FORM_FACTORS: string[] = [
	"PHONE",
	"DESKTOP",
	"TABLET",
	"ALL_FORM_FACTORS",
];

export const MAX_URLS = 10;

// "good" and "average" upper bounds per metric, matching the CrUX assessment
export const METRIC_THRESHOLDS: Record<MetricKey, [number, number]> = {
	CLS: [0.1, 0.25],
	FCP: [1800, 3000],
	LCP: [2500, 4000],
	TTFB: [800, 1800],
	INP: [200, 500],
	RTT: [75, 275],
};

const RAW_METRIC_KEYS: Record<string, MetricKey> = {
	cumulative_layout_shift: "CLS",
	first_contentful_paint: "FCP",
	largest_contentful_paint: "LCP",
	experimental_time_to_first_byte: "TTFB",
	interaction_to_next_paint: "INP",
	round_trip_time: "RTT",
};

// the History API only needs the stable metrics; experimental soft-navigation
// variants are added by kruk's experimental flag, while advanced/ad metrics
// are not rendered in history mode
export const HISTORY_METRIC_NAMES: string[] = Object.keys(RAW_METRIC_KEYS);

const SOFTNAV_RAW_KEYS: Record<string, SoftnavMetricKey> = {
	experimental_largest_contentful_paint_with_softnavs: "LCP-SN",
	experimental_cumulative_layout_shift_with_softnavs: "CLS-SN",
	experimental_interaction_to_next_paint_with_softnavs: "INP-SN",
	experimental_first_contentful_paint_with_softnavs: "FCP-SN",
};

// the History API accepts the four soft-navigation CWV metrics; NAV_TYPES-SN
// is supported too, but the history view does not render it, so the request
// carries exactly what convertHistoryData consumes
export const HISTORY_SOFTNAV_METRIC_NAMES: string[] =
	Object.keys(SOFTNAV_RAW_KEYS);

export function historyMetricSelection(experimental: boolean): string[] {
	return experimental
		? [...HISTORY_METRIC_NAMES, ...HISTORY_SOFTNAV_METRIC_NAMES]
		: HISTORY_METRIC_NAMES;
}

// kruk 0.5.0-beta advanced metrics: fraction distributions (no p75, no thresholds)
// NAV_TYPES-SN joined in kruk 0.8.0 as the experimental variant that includes
// soft navigations; it is present only when the request used experimental
export const FRACTION_METRIC_KEYS = [
	"NAV_TYPES",
	"NAV_TYPES-SN",
	"FORM_FACTORS",
	"LCP-RES",
] as const;

// LCP image phase breakdown: independent p75s in ms, no thresholds
export const SUBPART_METRIC_KEYS = [
	"LCP-TTFB",
	"LCP-LD",
	"LCP-LDur",
	"LCP-RD",
] as const;

// kruk 0.6.0 experimental ad metrics: independent p75s, no thresholds
export const AD_METRIC_KEYS = [
	"AD-COUNT",
	"AD-DENSITY",
	"AD-CPU",
	"AD-KB",
] as const;
export type AdMetricKey = (typeof AD_METRIC_KEYS)[number];

export const ADVANCED_METRIC_KEYS = [
	...FRACTION_METRIC_KEYS,
	...SUBPART_METRIC_KEYS,
	...AD_METRIC_KEYS,
] as const;

export type AdvancedMetricKey = (typeof ADVANCED_METRIC_KEYS)[number];

const ADVANCED_RAW_NAMES: Record<string, string> = {
	navigation_types: "NAV_TYPES",
	// Verified against the live API: with a metrics filter the API only
	// returns form_factors when it is listed here; omitting metrics returns
	// it automatically. It is ignored (not an error) when formFactor is set.
	form_factors: "FORM_FACTORS",
	largest_contentful_paint_resource_type: "LCP-RES",
	largest_contentful_paint_image_time_to_first_byte: "LCP-TTFB",
	largest_contentful_paint_image_resource_load_delay: "LCP-LD",
	largest_contentful_paint_image_resource_load_duration: "LCP-LDur",
	largest_contentful_paint_image_element_render_delay: "LCP-RD",
};

// metric names sent to the CrUX API: the classic 6 plus the advanced 7
// (kruk falls back to just the classic 6 when metrics is omitted)
export const REQUEST_METRIC_NAMES: string[] = [
	...Object.keys(RAW_METRIC_KEYS),
	...Object.keys(ADVANCED_RAW_NAMES),
];

// kruk's params.experimental adds the soft-navigation CWV variants (including
// FCP-SN and NAV_TYPES-SN as of 0.8.0), so the ad metrics join the request
// through the explicit metrics list
export const EXPERIMENTAL_AD_NAMES: string[] = [
	"experimental_ad_count",
	"experimental_ad_density",
	"experimental_ad_cpu",
	"experimental_ad_kilobytes",
];

// soft-navigation variants are assessed with the same bounds as the stable CWV
const SOFTNAV_THRESHOLDS: Record<SoftnavMetricKey, [number, number]> = {
	"LCP-SN": METRIC_THRESHOLDS.LCP,
	"CLS-SN": METRIC_THRESHOLDS.CLS,
	"INP-SN": METRIC_THRESHOLDS.INP,
	"FCP-SN": METRIC_THRESHOLDS.FCP,
};

const THRESHOLDS = {
	...METRIC_THRESHOLDS,
	...SOFTNAV_THRESHOLDS,
} as Record<DisplayMetricKey, [number, number]>;

export function metricRank(
	value: number,
	metric: DisplayMetricKey,
): "good" | "average" | "poor" {
	const [good, average] = THRESHOLDS[metric];
	if (value > average) return "poor";
	if (value > good) return "average";
	return "good";
}

interface CruxMetric {
	histogram?: number[];
	// the API returns small decimals (e.g. CLS) as strings such as "0.00"
	p75?: number | string | null;
	rank?: string;
}

export interface CruxSite {
	url: string;
	CLS?: CruxMetric;
	FCP?: CruxMetric;
	LCP?: CruxMetric;
	INP?: CruxMetric;
	TTFB?: CruxMetric;
	RTT?: CruxMetric;
	"LCP-SN"?: CruxMetric;
	"CLS-SN"?: CruxMetric;
	"INP-SN"?: CruxMetric;
	"FCP-SN"?: CruxMetric;
	minimalGood?: number;
}

// Prepend "https://" to humanized URLs like example.com or localhost,
// leaving existing schemes, protocol-relative URLs and paths untouched.
function prependHttp(url: string): string {
	const trimmed = url.trim();
	if (/^\.*\/|^(?!localhost)\w+?:/.test(trimmed)) {
		return trimmed;
	}
	return trimmed.replace(/^(?!(?:\w+?:)?\/\/)/, "https://");
}

export function normalizeUrl(url: string): string {
	const processed = prependHttp(url);
	try {
		new URL(processed);
		return processed;
	} catch {
		throw new Error(`Invalid URL: ${url}`);
	}
}

export function validateUrls(urls: string[]): string[] {
	if (!urls || urls.length === 0) {
		throw new Error("At least one URL is required");
	}

	if (urls.length > MAX_URLS) {
		throw new Error(`Maximum ${MAX_URLS} URLs allowed`);
	}

	return urls.map(normalizeUrl);
}

export function validateFormFactor(value: string | null): string | undefined {
	if (!value) return undefined;
	if (!VALID_FORM_FACTORS.includes(value)) {
		throw new Error(`Invalid form factor: ${value}`);
	}

	return value;
}

export function groupByMetricAndSort(
	data: CruxSite[] | null | undefined,
	sortBy: "histogram" | "p75" = "histogram",
): Partial<Record<DisplayMetricKey, Array<{ url: string } & CruxMetric>>> {
	if (!data) return {};

	const byMetric: Partial<
		Record<DisplayMetricKey, Array<{ url: string } & CruxMetric>>
	> = {};
	for (const key of DISPLAY_METRIC_KEYS) {
		byMetric[key] = [];
	}

	for (const site of data) {
		for (const metric of DISPLAY_METRIC_KEYS) {
			if (site[metric]) {
				byMetric[metric]?.push({ url: site.url, ...site[metric] });
			}
		}
	}

	for (const metric of DISPLAY_METRIC_KEYS) {
		byMetric[metric]?.sort((a, b) => {
			const aVal =
				sortBy === "histogram"
					? parseFloat(String(a.histogram?.[0] ?? 0))
					: parseFloat(String(a.p75 ?? 0));
			const bVal =
				sortBy === "histogram"
					? parseFloat(String(b.histogram?.[0] ?? 0))
					: parseFloat(String(b.p75 ?? 0));

			return bVal - aVal;
		});
	}

	return byMetric;
}

export function sanitizeError(error: unknown): string {
	if (error instanceof Error) {
		const msg = error.message;
		if (msg.includes("API key") || msg.includes("quota")) {
			return "Service temporarily unavailable. Please try again later.";
		}

		if (
			msg.includes("Invalid URL") ||
			msg.includes("Invalid form factor") ||
			msg.includes("At least one") ||
			msg.includes("Maximum")
		) {
			return msg;
		}

		return "Failed to fetch CrUX data. Please check your URLs and try again.";
	}

	return "An unexpected error occurred. Please try again.";
}

interface DateParts {
	year: number;
	month: number;
	day: number;
}

interface RawHistoryBin {
	start?: string;
	end?: string;
	densities?: Array<number | string | null>;
}

interface RawHistoryMetric {
	histogramTimeseries?: RawHistoryBin[];
	// the API returns small decimal p75s (e.g. CLS) as strings like "0.00"
	percentilesTimeseries?: { p75s?: Array<number | string | null> };
}

interface RawHistoryRecord {
	key?: { url?: string; origin?: string; formFactor?: string };
	metrics?: Record<string, RawHistoryMetric>;
	collectionPeriods?: Array<{ firstDate?: DateParts; lastDate?: DateParts }>;
}

// Latest-week snapshot (keeps Metric/UrlsByMetric working) plus the weekly series
export interface MetricHistory {
	histogram: number[];
	p75: number | "-";
	rank: string;
	p75s: Array<number | null>;
	histograms: number[][];
	ranks: Array<string | null>;
}

export interface HistorySite {
	url: string;
	CLS?: MetricHistory;
	FCP?: MetricHistory;
	LCP?: MetricHistory;
	INP?: MetricHistory;
	TTFB?: MetricHistory;
	RTT?: MetricHistory;
	"LCP-SN"?: MetricHistory;
	"CLS-SN"?: MetricHistory;
	"INP-SN"?: MetricHistory;
	"FCP-SN"?: MetricHistory;
	// null when the latest period does not contain all three stable CWV
	minimalGood: number | null;
}

export interface HistoryParams {
	url?: boolean;
	origin?: boolean;
	formFactor?: string;
	history: boolean;
	weeks: number;
	// end date of each weekly collection period, aligned with the series indexes
	dates: string[];
	collectionPeriod?: { firstDate?: DateParts; lastDate?: DateParts };
}

export interface HistoryConversion {
	params?: HistoryParams;
	metrics?: HistorySite[];
	error?: string;
}

function isoDate(date: DateParts): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${date.year}-${pad(date.month)}-${pad(date.day)}`;
}

// each weekly data point covers a 28-day collection period ending on its date
export function periodRange(iso: string | undefined): string {
	if (!iso) return "";
	const fmt = (date: Date) =>
		date.toLocaleDateString("en-GB", { dateStyle: "short", timeZone: "UTC" });
	const end = new Date(`${iso}T00:00:00Z`);
	const start = new Date(end);
	start.setUTCDate(start.getUTCDate() - 27);
	return `${fmt(start)} - ${fmt(end)}`;
}

export interface TrendChange {
	dir: "better" | "worse";
	label: string;
	title: string;
}

const TREND_THRESHOLD = 0.02;

// p75 change versus the selected earlier collection period; lower is better
// for every metric. Compare the exact positions in the series: silently
// skipping a null week would make the displayed comparison period wrong.
export function trendOf(
	p75s: Array<number | null> | undefined,
	trendWeeks: number,
	dates: string[] = [],
	metric?: DisplayMetricKey,
): TrendChange | null {
	if (!Array.isArray(p75s) || p75s.length <= trendWeeks) return null;

	const lastIndex = p75s.length - 1;
	const prevIndex = lastIndex - trendWeeks;
	if (prevIndex < 0) return null;

	const last = p75s[lastIndex];
	const prev = p75s[prevIndex];
	if (typeof last !== "number" || typeof prev !== "number") return null;

	const unit = metric?.startsWith("CLS") ? "" : metric ? " ms" : "";
	const range = periodRange(dates[prevIndex]);
	const weeksLabel = `vs ${trendWeeks} week${trendWeeks === 1 ? "" : "s"} earlier`;

	// A relative change from zero is undefined, but it can still be a real
	// regression (e.g. CLS 0.00 -> 0.05), so show the direction explicitly.
	if (prev === 0) {
		if (last === 0) return null;
		const dir = last > 0 ? "worse" : "better";
		return {
			dir,
			label: dir === "worse" ? "▲" : "▼",
			title: `${dir} from 0 to ${last}${unit}${range ? ` (${range})` : ` ${weeksLabel}`}`,
		};
	}

	const delta = (last - prev) / prev;
	if (!Number.isFinite(delta) || Math.abs(delta) < TREND_THRESHOLD) {
		return null;
	}

	const percent = Math.abs(Math.round(delta * 100));
	return {
		dir: delta < 0 ? "better" : "worse",
		label: `${delta < 0 ? "▼" : "▲"}${percent}%`,
		title: `${percent}% ${delta < 0 ? "better" : "worse"}${range ? ` (${range})` : ` ${weeksLabel}`}`,
	};
}

const MISSING_METRIC: MetricHistory = {
	histogram: [],
	p75: "-",
	rank: "-",
	p75s: [],
	histograms: [],
	ranks: [],
};

// the API mixes numbers and numeric strings ("0.00") in its series
function toNumberOrNull(
	value: number | string | null | undefined,
): number | null {
	const n = typeof value === "string" ? Number(value) : value;
	return typeof n === "number" && Number.isFinite(n) ? n : null;
}

function convertMetricHistory(
	raw: RawHistoryMetric,
	metric: DisplayMetricKey,
): MetricHistory {
	const p75s = (raw.percentilesTimeseries?.p75s ?? []).map(toNumberOrNull);
	const bins = raw.histogramTimeseries ?? [];
	const weeks = p75s.length || bins[0]?.densities?.length || 0;

	const histograms: number[][] = [];
	for (let week = 0; week < weeks; week++) {
		histograms.push(
			bins.map((bin) => {
				const density = toNumberOrNull(bin.densities?.[week]);
				return density === null ? 0 : Math.round(density * 10000) / 100;
			}),
		);
	}

	const ranks: Array<string | null> = p75s.map((value) =>
		value === null ? null : metricRank(value, metric),
	);

	// The header describes the latest collection period, so the snapshot must
	// come from that exact period. Do not fall back to an older week when the
	// latest p75 is null: that would mix unlike periods across URLs.
	const latest = p75s.length - 1;
	const latestP75 = latest >= 0 ? p75s[latest] : undefined;
	if (typeof latestP75 !== "number") {
		return { ...MISSING_METRIC, p75s, histograms, ranks };
	}

	return {
		histogram: histograms[latest] ?? [],
		p75: latestP75,
		rank: ranks[latest] ?? "-",
		p75s,
		histograms,
		ranks,
	};
}

export function convertHistoryData(
	data: RawHistoryRecord[],
): HistoryConversion {
	if (!data || data.length === 0) {
		return { error: "data not found" };
	}

	const key = data[0].key ?? {};
	const periods = data[0].collectionPeriods ?? [];

	const dates = periods
		.map((period) => period.lastDate)
		.filter((date): date is DateParts => !!date)
		.map(isoDate);

	const params: HistoryParams = {
		history: true,
		weeks: dates.length,
		dates,
		// latest 28-day collection period — the window the table values are computed over
		collectionPeriod: {
			firstDate: periods.at(-1)?.firstDate,
			lastDate: periods.at(-1)?.lastDate,
		},
	};
	if (key.url) params.url = true;
	if (key.origin) params.origin = true;
	if (key.formFactor) params.formFactor = key.formFactor;

	const metrics = data.map((record): HistorySite => {
		const item: HistorySite = {
			url: ((record.key?.url || record.key?.origin) ?? "")
				.replaceAll("https://", "")
				.replaceAll("http://", ""),
			minimalGood: null,
		};
		const coreGood: number[] = [];

		for (const [rawName, abbr] of Object.entries(RAW_METRIC_KEYS)) {
			const raw = record.metrics?.[rawName];
			const history = raw
				? convertMetricHistory(raw, abbr)
				: { ...MISSING_METRIC };
			item[abbr] = history;

			if (
				CORE_WEB_VITALS.includes(abbr) &&
				typeof history.histogram[0] === "number"
			) {
				coreGood.push(history.histogram[0]);
			}
		}

		// a minimum over only the available CWV would overstate low-traffic
		// URLs as 100% good, so require a value for every stable CWV
		if (coreGood.length === CORE_WEB_VITALS.length) {
			item.minimalGood = Math.min(...coreGood);
		}

		// soft-navigation variants exist only when the experimental request
		// returned them, so their cards/columns stay hidden otherwise
		for (const [rawName, abbr] of Object.entries(SOFTNAV_RAW_KEYS)) {
			const raw = record.metrics?.[rawName];
			if (!raw) continue;
			item[abbr] = convertMetricHistory(raw, abbr);
		}

		return item;
	});

	metrics.sort((a, b) => (b.minimalGood ?? -1) - (a.minimalGood ?? -1));

	return { params, metrics };
}

// --- kruk 0.5.0-beta advanced metrics ----------------------------------------

// fraction distribution in percents summing to ~100 (kruk converts the 0..1 API values)
export interface FractionMetric {
	fractions: Record<string, number>;
}

// LCP image subpart: independent p75 in milliseconds, no good/average/poor thresholds
export interface SubpartMetric {
	p75: number;
}

export type AdvancedMetric = FractionMetric | SubpartMetric;

export interface AdvancedSite {
	url: string;
	NAV_TYPES?: FractionMetric;
	"NAV_TYPES-SN"?: FractionMetric;
	FORM_FACTORS?: FractionMetric;
	"LCP-RES"?: FractionMetric;
	"LCP-TTFB"?: SubpartMetric;
	"LCP-LD"?: SubpartMetric;
	"LCP-LDur"?: SubpartMetric;
	"LCP-RD"?: SubpartMetric;
	"AD-COUNT"?: SubpartMetric;
	"AD-DENSITY"?: SubpartMetric;
	"AD-CPU"?: SubpartMetric;
	"AD-KB"?: SubpartMetric;
}

export type AdvancedGroupedMetrics = Partial<
	Record<AdvancedMetricKey, Array<{ url: string } & AdvancedMetric>>
>;

// the API returns small decimal p75s (e.g. CLS, ad count) as strings like "0.58"
function toFiniteNumber(value: unknown): number | undefined {
	if (value === "-" || value === null || value === undefined) return undefined;
	const n = typeof value === "number" ? value : Number(value);
	return Number.isFinite(n) ? n : undefined;
}

// kruk already sorts sites by minimalGood; keep that order so the advanced view
// lists URLs in the same sequence as the overview table
export function groupAdvancedByMetric(
	data: AdvancedSite[] | null | undefined,
): AdvancedGroupedMetrics {
	if (!data) return {};

	const grouped: AdvancedGroupedMetrics = {};
	for (const key of ADVANCED_METRIC_KEYS) {
		grouped[key] = [];
	}

	for (const site of data) {
		for (const key of ADVANCED_METRIC_KEYS) {
			const metric = site[key];
			if (!metric) continue;

			if ("fractions" in metric) {
				if (metric.fractions && Object.keys(metric.fractions).length > 0) {
					grouped[key]?.push({ url: site.url, fractions: metric.fractions });
				}
			} else {
				const p75 = toFiniteNumber(metric.p75);
				if (p75 !== undefined) {
					grouped[key]?.push({ url: site.url, p75 });
				}
			}
		}
	}

	// drop empty keys so the UI can hide those sections entirely
	for (const key of ADVANCED_METRIC_KEYS) {
		if (grouped[key]?.length === 0) {
			delete grouped[key];
		}
	}

	return grouped;
}
