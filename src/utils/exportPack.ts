import { BUSINESS_META, CTA_GOAL_LABELS, TONE_LABELS } from '../data/presets';
import type { CopySectionKey, WebsiteCopySet } from '../types/copy';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function countCopyWords(copySet: WebsiteCopySet): number {
  const parts: string[] = [
    copySet.homepage.heroKicker,
    copySet.homepage.heroHeadline,
    copySet.homepage.heroSubheadline,
    copySet.homepage.primaryCtaLabel,
    copySet.homepage.secondaryCtaLabel,
    copySet.homepage.trustStatement,
    copySet.homepage.aboutHeading,
    copySet.homepage.aboutParagraph,
    ...copySet.homepage.valuePillars.flatMap((p) => [p.title, p.description]),
    copySet.services.sectionHeading,
    copySet.services.sectionIntro,
    ...copySet.services.items.flatMap((s) => [
      s.name,
      s.durationOrScope,
      s.headline,
      s.description,
      s.benefitLine,
      s.ctaLabel,
    ]),
    copySet.cta.sectionHeadline,
    copySet.cta.supportingCopy,
    copySet.cta.primaryButtonLabel,
    copySet.cta.secondaryActionText,
    copySet.cta.formPrompt,
    copySet.cta.reassuranceNote,
    copySet.cta.availabilityNote,
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function buildSectionMarkdown(copySet: WebsiteCopySet, section: CopySectionKey): string {
  if (section === 'homepage') {
    const pillars = copySet.homepage.valuePillars
      .map((p) => `### ${p.number}. ${p.title}\n${p.description}`)
      .join('\n\n');
    return [
      `## Homepage Copy — ${copySet.brief.businessName}`,
      '',
      `**Kicker:** ${copySet.homepage.heroKicker}`,
      `**Hero Headline:** ${copySet.homepage.heroHeadline}`,
      `**Hero Subheadline:** ${copySet.homepage.heroSubheadline}`,
      `**Primary CTA:** ${copySet.homepage.primaryCtaLabel}`,
      `**Secondary CTA:** ${copySet.homepage.secondaryCtaLabel}`,
      '',
      '### Value Pillars',
      pillars,
      '',
      `**Trust Statement:** ${copySet.homepage.trustStatement}`,
      '',
      `### ${copySet.homepage.aboutHeading}`,
      copySet.homepage.aboutParagraph,
    ].join('\n');
  }

  if (section === 'services') {
    const items = copySet.services.items
      .map(
        (s) =>
          `### ${s.number}. ${s.name} (${s.durationOrScope})\n**${s.headline}**\n\n${s.description}\n\n- Key Outcome: ${s.benefitLine}\n- Button Label: \`${s.ctaLabel}\``
      )
      .join('\n\n');
    return [
      `## Services Page Copy — ${copySet.brief.businessName}`,
      '',
      `### ${copySet.services.sectionHeading}`,
      copySet.services.sectionIntro,
      '',
      items,
    ].join('\n');
  }

  if (section === 'cta') {
    return [
      `## CTA & Contact Section — ${copySet.brief.businessName}`,
      '',
      `**Headline:** ${copySet.cta.sectionHeadline}`,
      `**Supporting Copy:** ${copySet.cta.supportingCopy}`,
      `**Primary Button:** \`${copySet.cta.primaryButtonLabel}\``,
      `**Secondary Action:** ${copySet.cta.secondaryActionText}`,
      `**Form Prompt:** ${copySet.cta.formPrompt}`,
      `**Reassurance Note:** ${copySet.cta.reassuranceNote}`,
      `**Hours / Availability:** ${copySet.cta.availabilityNote}`,
      '',
      '### Contact Details',
      `- Phone: ${copySet.cta.contactChannels.phoneLabel}`,
      `- Email: ${copySet.cta.contactChannels.emailLabel}`,
      `- Address: ${copySet.cta.contactChannels.addressLabel}`,
    ].join('\n');
  }

  return [
    `## SEO Metadata — ${copySet.brief.businessName}`,
    '',
    `- **Page Title:** ${copySet.seo.pageTitle}`,
    `- **Meta Description:** ${copySet.seo.metaDescription}`,
    `- **URL Slug:** \`${copySet.seo.urlSlug}\``,
  ].join('\n');
}

export function buildGitHubReadmeMarkdown(copySet: WebsiteCopySet): string {
  const businessLabel = BUSINESS_META[copySet.brief.businessType].label;
  const toneLabel = TONE_LABELS[copySet.brief.toneProfile].label;
  const ctaLabel = CTA_GOAL_LABELS[copySet.brief.ctaGoal].label;
  const wordCount = countCopyWords(copySet);

  const notesTable = copySet.promptLogic.frameworkNotes
    .map((n) => `| ${n.section} | ${n.conversionGoal} | ${n.promptRuleApplied} |`)
    .join('\n');

  return [
    `# ${copySet.brief.businessName} — Website Copy Deliverable`,
    '',
    `> Complete AI-assisted website copy pack (Homepage + Services + CTA + SEO) documented with structured prompt logic and ready for Framer, Lovable, Google Docs, or MS Word.`,
    '',
    `- **Business Type:** ${businessLabel}`,
    `- **Location:** ${copySet.brief.location}`,
    `- **Tone Profile:** ${toneLabel}`,
    `- **Primary CTA Goal:** ${ctaLabel}`,
    `- **Total Word Count:** ${wordCount} words`,
    '',
    '---',
    '',
    '## 1. Client Brief',
    '',
    `| Field | Value |`,
    `| :--- | :--- |`,
    `| Business Name | ${copySet.brief.businessName} |`,
    `| Target Audience | ${copySet.brief.targetAudience} |`,
    `| Core Value Proposition | ${copySet.brief.coreOffer} |`,
    `| Requested Services | ${copySet.brief.servicesInput} |`,
    `| Proof Point | ${copySet.brief.proofPoint || 'Process & hospitality focused'} |`,
    '',
    '---',
    '',
    '## 2. Prompt Engineering Logic',
    '',
    '### System Instruction',
    '```text',
    copySet.promptLogic.systemPrompt,
    '```',
    '',
    '### Structured User Prompt',
    '```markdown',
    copySet.promptLogic.structuredUserPrompt,
    '```',
    '',
    '### Tone Adaptation Rationale',
    copySet.promptLogic.toneAdaptationRationale,
    '',
    '### Conversion Rules Applied',
    '| Section | Conversion Goal | Prompt Rule Applied |',
    '| :--- | :--- | :--- |',
    notesTable,
    '',
    '---',
    '',
    '## 3. Website Copy Output',
    '',
    buildSectionMarkdown(copySet, 'homepage'),
    '',
    '---',
    '',
    buildSectionMarkdown(copySet, 'services'),
    '',
    '---',
    '',
    buildSectionMarkdown(copySet, 'cta'),
    '',
    '---',
    '',
    buildSectionMarkdown(copySet, 'seo'),
    '',
  ].join('\n');
}

export function buildWordDocumentHtml(copySet: WebsiteCopySet): string {
  const businessLabel = escapeHtml(BUSINESS_META[copySet.brief.businessType].label);
  const toneLabel = escapeHtml(TONE_LABELS[copySet.brief.toneProfile].label);
  const ctaLabel = escapeHtml(CTA_GOAL_LABELS[copySet.brief.ctaGoal].label);

  const pillarsHtml = copySet.homepage.valuePillars
    .map(
      (p) =>
        `<li><strong>${escapeHtml(p.number)}. ${escapeHtml(p.title)}</strong> — ${escapeHtml(p.description)}</li>`
    )
    .join('\n');

  const servicesHtml = copySet.services.items
    .map(
      (s) => `
      <div style="margin-bottom:16px;padding:12px;border:1px solid #cbd5e1;">
        <h4 style="margin:0 0 4px 0;font-size:13pt;">${escapeHtml(s.number)}. ${escapeHtml(s.name)} (${escapeHtml(s.durationOrScope)})</h4>
        <p style="margin:0 0 6px 0;"><strong>${escapeHtml(s.headline)}</strong></p>
        <p style="margin:0 0 6px 0;">${escapeHtml(s.description)}</p>
        <p style="margin:0;color:#334155;"><em>Outcome:</em> ${escapeHtml(s.benefitLine)} · <em>CTA:</em> ${escapeHtml(s.ctaLabel)}</p>
      </div>`
    )
    .join('\n');

  const notesRows = copySet.promptLogic.frameworkNotes
    .map(
      (n) => `
      <tr>
        <td style="padding:8px;border:1px solid #cbd5e1;font-weight:bold;">${escapeHtml(n.section)}</td>
        <td style="padding:8px;border:1px solid #cbd5e1;">${escapeHtml(n.conversionGoal)}</td>
        <td style="padding:8px;border:1px solid #cbd5e1;">${escapeHtml(n.promptRuleApplied)}</td>
      </tr>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(copySet.brief.businessName)} Website Copy Pack</title>
  <style>
    body { font-family: Calibri, Arial, sans-serif; color: #0f172a; line-height: 1.5; max-width: 780px; margin: 24px auto; }
    h1 { font-size: 22pt; margin-bottom: 4px; color: #0f172a; }
    h2 { font-size: 15pt; margin-top: 24px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; color: #1e40af; }
    h3 { font-size: 12pt; margin-top: 14px; }
    pre { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 10px; font-family: Consolas, monospace; font-size: 9pt; white-space: pre-wrap; }
    table { border-collapse: collapse; width: 100%; margin-top: 8px; }
    th { background: #f1f5f9; padding: 8px; border: 1px solid #cbd5e1; text-align: left; }
  </style>
</head>
<body>
  <h1>${escapeHtml(copySet.brief.businessName)} — Website Copy Deliverable</h1>
  <p style="color:#475569;">${businessLabel} · ${escapeHtml(copySet.brief.location)} · Tone: ${toneLabel} · CTA Goal: ${ctaLabel}</p>

  <h2>1. Homepage Copy</h2>
  <p><strong>Hero Kicker:</strong> ${escapeHtml(copySet.homepage.heroKicker)}</p>
  <p><strong>Hero Headline:</strong> ${escapeHtml(copySet.homepage.heroHeadline)}</p>
  <p><strong>Hero Subheadline:</strong> ${escapeHtml(copySet.homepage.heroSubheadline)}</p>
  <p><strong>Primary CTA:</strong> ${escapeHtml(copySet.homepage.primaryCtaLabel)} &nbsp;|&nbsp; <strong>Secondary CTA:</strong> ${escapeHtml(copySet.homepage.secondaryCtaLabel)}</p>
  <h3>Value Pillars</h3>
  <ul>${pillarsHtml}</ul>
  <p><strong>Trust Statement:</strong> ${escapeHtml(copySet.homepage.trustStatement)}</p>
  <h3>${escapeHtml(copySet.homepage.aboutHeading)}</h3>
  <p>${escapeHtml(copySet.homepage.aboutParagraph)}</p>

  <h2>2. Services Page Copy</h2>
  <h3>${escapeHtml(copySet.services.sectionHeading)}</h3>
  <p>${escapeHtml(copySet.services.sectionIntro)}</p>
  ${servicesHtml}

  <h2>3. CTA & Contact Section</h2>
  <p><strong>Headline:</strong> ${escapeHtml(copySet.cta.sectionHeadline)}</p>
  <p>${escapeHtml(copySet.cta.supportingCopy)}</p>
  <p><strong>Primary Button:</strong> ${escapeHtml(copySet.cta.primaryButtonLabel)} · <strong>Secondary Prompt:</strong> ${escapeHtml(copySet.cta.secondaryActionText)}</p>
  <p><strong>Form Heading:</strong> ${escapeHtml(copySet.cta.formPrompt)}</p>
  <p><strong>Reassurance:</strong> ${escapeHtml(copySet.cta.reassuranceNote)}</p>
  <p><strong>Availability:</strong> ${escapeHtml(copySet.cta.availabilityNote)}</p>
  <p><strong>Contact:</strong> ${escapeHtml(copySet.cta.contactChannels.phoneLabel)} · ${escapeHtml(copySet.cta.contactChannels.emailLabel)} · ${escapeHtml(copySet.cta.contactChannels.addressLabel)}</p>

  <h2>4. SEO Metadata</h2>
  <p><strong>Page Title:</strong> ${escapeHtml(copySet.seo.pageTitle)}</p>
  <p><strong>Meta Description:</strong> ${escapeHtml(copySet.seo.metaDescription)}</p>
  <p><strong>URL Slug:</strong> ${escapeHtml(copySet.seo.urlSlug)}</p>

  <h2>5. Prompt Engineering Logic</h2>
  <h3>System Prompt</h3>
  <pre>${escapeHtml(copySet.promptLogic.systemPrompt)}</pre>
  <h3>Structured User Prompt</h3>
  <pre>${escapeHtml(copySet.promptLogic.structuredUserPrompt)}</pre>
  <h3>Tone Adaptation Rationale</h3>
  <p>${escapeHtml(copySet.promptLogic.toneAdaptationRationale)}</p>
  <table>
    <thead>
      <tr><th>Section</th><th>Conversion Goal</th><th>Prompt Rule Applied</th></tr>
    </thead>
    <tbody>${notesRows}</tbody>
  </table>
</body>
</html>`;
}

export function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function slugifyFilename(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'website-copy'
  );
}
