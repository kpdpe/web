import { PosterDocument, PosterSettings, POSTER_FORMATS, posterAsset } from './poster-model';
import { GENERAL_FUND_LOGO } from './general-fund-poster';
import { posterPlainText } from './fundraising-poster';

type LoadImage = (url: string) => Promise<HTMLImageElement | null>;

/** Shared print layout for General Fund and Campaign. All coordinates use a 1080px page. */
export async function renderFundraisingPoster(
  doc: PosterDocument, settings: PosterSettings, loadImage: LoadImage,
  loadQr: (url: string) => Promise<HTMLImageElement | null>,
): Promise<{ canvas: HTMLCanvasElement; pages: HTMLCanvasElement[]; warnings: string[] }> {
  if (!doc.title.trim()) throw new Error('Enter a poster headline before downloading.');
  const format = POSTER_FORMATS[settings.format];
  const identity = doc.generalFund || doc.fundraising!.identity;
  const campaign = !doc.generalFund;
  const warnings = [...identity.warnings];
  const pages: HTMLCanvasElement[] = [];
  const scale = format.width / 1080;
  const height = format.height / scale;
  const margin = 54, width = 972;
  const monochrome = settings.style === 'minimal';
  const purple = monochrome ? '#252525' : '#7014ce';
  const green = monochrome ? '#666666' : '#78b645';
  const navy = '#10132d';
  await document.fonts?.ready;
  const [brand, organizationLogo, photo, qr] = await Promise.all([
    loadImage(GENERAL_FUND_LOGO),
    settings.showOrganizationLogo !== false ? loadImage(posterAsset(doc.logo)) : Promise.resolve(null),
    settings.showImage ? loadImage(doc.image.startsWith('data:image/') ? doc.image : posterAsset(doc.image))
      .then(image => image || loadImage(posterAsset(doc.defaultImage))) : Promise.resolve(null),
    settings.showQr && doc.published && doc.url ? loadQr(doc.url) : Promise.resolve(null),
  ]);
  if (!brand) throw new Error('The official GiveAnywhere logo is unavailable. Please retry.');
  if (settings.showQr && doc.published && doc.url && !qr) throw new Error('Unable to render the donation QR code.');
  if (settings.showImage && !photo) warnings.push('Image unavailable; using a text-only layout.');

  let canvas!: HTMLCanvasElement;
  let ctx!: CanvasRenderingContext2D;
  function page(): void {
    canvas = document.createElement('canvas'); canvas.width = format.width; canvas.height = format.height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Your browser cannot render posters.');
    ctx = context; ctx.scale(scale, scale); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1080, height);
    ctx.textBaseline = 'top'; pages.push(canvas);
  }
  function wrap(value: string, size: number, maxWidth = width, weight = 'normal'): string[] {
    ctx.font = `${weight} ${size}px Arial, sans-serif`;
    const rows: string[] = [];
    for (const paragraph of value.split('\n')) {
      let row = '';
      for (const word of paragraph.split(/\s+/).filter(Boolean)) {
        if (ctx.measureText(word).width > maxWidth) {
          if (row) rows.push(row);
          row = '';
          for (const char of word) {
            if (row && ctx.measureText(row + char).width > maxWidth) { rows.push(row); row = ''; }
            row += char;
          }
        } else if (row && ctx.measureText(row + ' ' + word).width > maxWidth) {
          rows.push(row); row = word;
        } else row += (row ? ' ' : '') + word;
      }
      rows.push(row);
    }
    return rows;
  }
  function text(value: string, x: number, y: number, size: number, maxWidth = width, weight = 'normal', color = navy): number {
    const rows = wrap(value, size, maxWidth, weight);
    ctx.fillStyle = color;
    rows.forEach((row, index) => ctx.fillText(row, x, y + index * size * 1.25));
    return rows.length * size * 1.25;
  }
  function contain(image: HTMLImageElement, x: number, y: number, w: number, h: number): void {
    const ratio = Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const iw = image.naturalWidth * ratio, ih = image.naturalHeight * ratio;
    ctx.save();
    if (monochrome) ctx.filter = 'grayscale(1)';
    ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); ctx.restore();
  }
  function label(value: string, y: number): void {
    ctx.fillStyle = green; ctx.fillRect(margin, y + 9, 40, 5);
    text(value, margin + 54, y, 18, width - 54, 'bold', purple);
  }
  page();
  const legal = [identity.legalName ? 'Legal name: ' + identity.legalName : '', identity.ein ? 'EIN: ' + identity.ein : '', identity.address,
    settings.showWebsite !== false ? identity.website : ''].filter(Boolean).join('\n');
  const legalHeight = legal ? wrap(legal, 17, 615).length * 21.25 + 32 : 30;
  const footerTop = height - margin - Math.max(legalHeight, 65);
  const qrTop = footerTop - 250;
  const contentBottom = qrTop - 22;
  function footer(): void {
    ctx.fillStyle = monochrome ? '#f4f4f4' : '#f7f3fc'; ctx.fillRect(margin, qrTop, width, 222);
    if (qr) {
      ctx.save(); ctx.imageSmoothingEnabled = false;
      contain(qr, margin + 12, qrTop + 12, 198, 198); ctx.restore();
    }
    const ctaX = margin + (qr ? 248 : 24), ctaWidth = width - (qr ? 272 : 48);
    text(campaign ? 'DONATE TO THIS CAMPAIGN' : 'SUPPORT OUR MISSION', ctaX, qrTop + 22, 17, ctaWidth, 'bold', purple);
    text(doc.published ? 'Scan to Give' : 'DRAFT PREVIEW', ctaX, qrTop + 53, 48, ctaWidth, 'bold');
    ctx.fillStyle = green; ctx.fillRect(ctaX, qrTop + 118, Math.min(ctaWidth, 340), 5);
    const linkRows = wrap(doc.url, 17, ctaWidth);
    if (linkRows.length > 3) throw new Error('Use the saved short donation link to keep the footer readable.');
    if (doc.published) text(doc.url, ctaX, qrTop + 143, 17, ctaWidth);
    label('ORGANIZATION INFORMATION', footerTop);
    if (legal) text(legal, margin, footerTop + 30, 17, 615);
    contain(brand!, 714, footerTop + 22, 312, 65);
    ctx.fillStyle = green; ctx.fillRect(margin, height - 22, width, 3);
  }
  function continuation(): number {
    footer(); page();
    let y = margin;
    y += text(doc.organization, margin, y, 24, width, 'bold') + 15;
    label(campaign ? 'ABOUT THIS CAMPAIGN — CONTINUED' : 'OUR MISSION — CONTINUED', y);
    return y + 40;
  }
  let y = margin;
  if (organizationLogo) contain(organizationLogo, margin, y, 110, 75);
  const nameX = margin + (organizationLogo ? 132 : 0);
  const nameHeight = text(doc.organization, nameX, y, 30, 1080 - margin - nameX, 'bold');
  y += Math.max(organizationLogo ? 80 : 0, nameHeight) + 13;
  text(campaign ? 'FUNDRAISING CAMPAIGN' : 'GENERAL FUND', margin, y, 17, width, 'bold', purple); y += 40;
  let titleSize = 64, titleWidth = photo ? 475 : width;
  while (wrap(doc.title, titleSize, titleWidth, 'bold').length > 3 && titleSize > 40) titleSize -= 2;
  if (wrap(doc.title, titleSize, titleWidth, 'bold').length > 4) { titleWidth = width; titleSize = 40; }
  const titleHeight = wrap(doc.title, titleSize, titleWidth, 'bold').length * titleSize * 1.25;
  const subtitle = posterPlainText(doc.subtitle);
  const subtitleHeight = subtitle ? wrap(subtitle, 25, titleWidth).length * 31.25 + 25 : 0;
  const heroHeight = photo && titleWidth < width ? Math.max(315, titleHeight + subtitleHeight + 25) : titleHeight + subtitleHeight + 20;
  if (y + heroHeight > contentBottom - 90) throw new Error('The headline or tagline is too long. Edit the poster headline to leave room for the description.');
  text(doc.title, margin, y, titleSize, titleWidth, 'bold', purple);
  ctx.fillStyle = green; ctx.fillRect(margin, y + titleHeight + 5, Math.min(titleWidth, 320), 5);
  if (subtitle) text(subtitle, margin, y + titleHeight + 25, 25, titleWidth);
  if (photo && titleWidth < width) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(563, y, 463, heroHeight, 14); ctx.clip();
    ctx.filter = `${settings.grayscale || monochrome ? 'grayscale(1)' : ''} ${settings.inkSaver ? 'brightness(1.08) contrast(.92)' : ''}`.trim() || 'none';
    // Contain rather than stretch or crop faces from uploaded artwork.
    contain(photo, 563, y, 463, heroHeight); ctx.restore();
  } else if (photo) warnings.push('Long headline uses a full-width text layout.');
  y += heroHeight + 24;
  label(campaign ? 'ABOUT THIS CAMPAIGN' : 'OUR MISSION', y); y += 34;
  const descriptionRows = doc.description.trim() ? wrap(posterPlainText(doc.description), 23) : [];
  const finance = doc.fundraising;
  const showFinance = campaign && finance && (finance.goal !== undefined || finance.raised !== undefined || finance.deadline);
  const financeSpace = showFinance ? (finance!.deadline ? 152 : 120) : 0;
  if (y + financeSpace + 40 > contentBottom) throw new Error('The headline or tagline leaves too little room for the description. Edit the poster headline or tagline.');
  const firstCapacity = Math.max(0, Math.floor((contentBottom - y - financeSpace - 32) / 28.75));
  let remaining = descriptionRows.slice(firstCapacity);
  for (const row of descriptionRows.slice(0, firstCapacity)) y += text(row, margin, y, 23);
  if (remaining.length) { text('Description continues on the following page.', margin, y + 5, 17); y += 32; }
  if (showFinance) {
    y += 15;
    const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: finance!.currency, maximumFractionDigits: 2 }).format(value);
    ctx.fillStyle = monochrome ? '#f4f4f4' : '#f7f3fc'; ctx.fillRect(margin, y, width, financeSpace - 12);
    let x = margin + 20;
    if (finance!.goal !== undefined) {
      text('OUR GOAL', x, y + 12, 16, 350, 'bold', purple);
      text(money(finance!.goal), x, y + 36, 36, 350, 'bold', purple); x += 390;
    }
    if (finance!.raised !== undefined) {
      text('AMOUNT RAISED', x, y + 12, 16, 500, 'bold', purple);
      text(money(finance!.raised), x, y + 36, 27, 500, 'bold');
      if (finance!.goal !== undefined) {
        const percent = finance!.raised / finance!.goal * 100;
        text(Math.round(percent) + '% of goal', x + 300, y + 41, 17, 220);
        ctx.fillStyle = '#dedbe7'; ctx.fillRect(x, y + 76, 520, 12);
        ctx.fillStyle = purple; ctx.fillRect(x, y + 76, 520 * Math.max(0, Math.min(1, percent / 100)), 12);
      }
    }
    if (finance!.deadline) text('Deadline: ' + finance!.deadline, margin + 20, y + financeSpace - 43, 17, width - 40);
  }
  while (remaining.length) {
    if (!format.mm) throw new Error('This description needs continuation pages. Select Letter or A4 PDF.');
    y = continuation();
    const capacity = Math.floor((contentBottom - y) / 28.75);
    if (capacity < 1) throw new Error('Organization information is too long for this format.');
    for (const row of remaining.slice(0, capacity)) y += text(row, margin, y, 23);
    remaining = remaining.slice(capacity);
  }
  footer();
  if (pages.length > 1) warnings.push(`Full description preserved across ${pages.length} pages.`);
  return { canvas: pages[0], pages, warnings };
}
