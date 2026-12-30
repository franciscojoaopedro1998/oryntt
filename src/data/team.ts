/**
 * The people behind ORYNTT, shown on /sobre. The section stays hidden while the
 * list is empty. Photos go in /public/team (square, at least 600 × 600).
 */

export interface TeamMember {
	name: string;
	role: { pt: string; en: string };
	/** One or two sentences in the first person plural voice of the site. */
	bio: { pt: string; en: string };
	photo?: string;
	linkedin?: string;
}

export const team: TeamMember[] = [];
