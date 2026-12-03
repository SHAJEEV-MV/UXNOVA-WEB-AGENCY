/**
 * VERIFIED PROOF: the single place to add real testimonials, client logos, results and case studies.
 *
 * RULES (owner decision): every array below stays EMPTY until the content is real and approved by the
 * client it is about. Never add placeholder, sample or "example" entries here. While an array is empty its
 * block does not render, and when all four are empty the whole Proof section is absent from the page
 * (no heading, no gap).
 *
 * To add proof later, just push an object into the right array. No component or layout changes needed.
 */

export interface Testimonial {
  /** The client's own words, used with their permission. */
  quote: string;
  name: string;
  /** e.g. "Director, Example Institute". Required so the quote is attributable. */
  role: string;
  /** Optional link to a public review or the live project. */
  sourceUrl?: string;
}

export interface ClientLogo {
  name: string;
  /** Path under /public, e.g. "/assets/proof/client-name.svg". Use the client's approved logo only. */
  src: string;
  /** Optional link to the client's site. */
  href?: string;
}

export interface ProofResult {
  /** The figure exactly as it can be verified, e.g. "3 weeks". */
  value: string;
  label: string;
  /** Where the number comes from (required: no unsourced statistics). */
  source: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  category: string;
  summary: string;
  /** Internal path or URL of the full write-up or live site. */
  href: string;
  /** Optional preview image under /public. */
  image?: string;
}

export const proof: {
  testimonials: Testimonial[];
  clientLogos: ClientLogo[];
  results: ProofResult[];
  caseStudies: CaseStudy[];
} = {
  testimonials: [],
  clientLogos: [],
  results: [],
  caseStudies: [],
};

export const hasProof =
  proof.testimonials.length > 0 ||
  proof.clientLogos.length > 0 ||
  proof.results.length > 0 ||
  proof.caseStudies.length > 0;
