// Email clients ignore stylesheets and Tailwind, so every style is inline and the palette is fixed
// neutral greys that read on light and dark mail clients alike.
export const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export interface EmailLayoutInput {
  readonly brandName: string;
  readonly heading: string;
  // Already-escaped HTML paragraphs.
  readonly bodyHtml: string;
  readonly button?: { readonly label: string; readonly url: string };
  readonly footnoteHtml?: string;
}

export const renderEmailLayout = ({ brandName, heading, bodyHtml, button, footnoteHtml }: EmailLayoutInput): string => `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:8px;padding:32px;">
        <tr><td style="font-size:14px;color:#52525b;padding-bottom:16px;">${escapeHtml(brandName)}</td></tr>
        <tr><td style="font-size:22px;font-weight:bold;padding-bottom:16px;">${escapeHtml(heading)}</td></tr>
        <tr><td style="font-size:16px;line-height:1.5;">${bodyHtml}</td></tr>
        ${
          button
            ? `<tr><td style="padding:24px 0;"><a href="${escapeHtml(button.url)}" style="display:inline-block;background:#18181b;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:6px;">${escapeHtml(button.label)}</a></td></tr>`
            : ''
        }
        ${footnoteHtml ? `<tr><td style="font-size:13px;line-height:1.5;color:#71717a;">${footnoteHtml}</td></tr>` : ''}
      </table>
    </td></tr>
  </table>
</body>
</html>`;
