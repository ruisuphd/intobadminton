/**
 * Blog JSON normally bans raw URLs to stop imported forum leakage.
 * Original Laws / equipment / coaching explainers may cite official BWF hosts,
 * Shuttle Time PDFs, Badminton England coaching PDFs, PubMed/PMC papers, and
 * manufacturer product/spec pages used for speed-rating conventions.
 */
const ALLOWED_HOST_RE =
  /^https:\/\/(corporate\.bwfbadminton\.com|system\.bwfbadminton\.com|extranet\.bwf\.sport|shuttletime\.bwfbadminton\.com|bwfbadminton\.com|images\.gc\.badmintonenglandservices\.co\.uk|pubmed\.ncbi\.nlm\.nih\.gov|www\.ncbi\.nlm\.nih\.gov|www\.yonex\.com|us\.yonex\.com|yonex\.com|www\.victorsport\.com|victorsport\.com|ca\.victorsport\.com)(\/|$)/i;

const URL_RE = /https?:\/\/[^\s"'<>)\]]+/gi;

export function extractArticleUrls(blob: string): string[] {
  return blob.match(URL_RE) ?? [];
}

export function isAllowedArticleUrl(url: string): boolean {
  return ALLOWED_HOST_RE.test(url);
}

export function disallowedArticleUrls(blob: string): string[] {
  return extractArticleUrls(blob).filter((url) => !isAllowedArticleUrl(url));
}
