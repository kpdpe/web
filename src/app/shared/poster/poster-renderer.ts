import { GENERAL_FUND_LOGO } from './general-fund-poster';
import { toDataURL } from 'qrcode';
import { jsPDF } from 'jspdf';
import { PosterDocument, PosterSettings, POSTER_FORMATS, posterAsset } from './poster-model';

/** Per-editor cache: private/signed assets never survive a tenant or editor change. */
export class PosterRenderer {
  private readonly images = new Map<string, Promise<HTMLImageElement | null>>();
  private readonly qr = new Map<string, Promise<string>>();
  clear(): void { this.images.clear(); this.qr.clear(); }
  private image(url: string): Promise<HTMLImageElement | null> {
    if (!url) return Promise.resolve(null);
    if (!this.images.has(url)) {
      if (this.images.size >= 32) this.images.delete(this.images.keys().next().value!);
      this.images.set(url, new Promise(resolve => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.referrerPolicy = 'no-referrer';
        const finish = (value: HTMLImageElement | null) => {
          clearTimeout(timeout); image.onload = null; image.onerror = null; resolve(value);
        };
        const timeout = setTimeout(() => { finish(null); image.src = ''; }, 10000);
        image.onload = () => finish(image.naturalWidth ? image : null);
        image.onerror = () => finish(null);
        image.src = url;
      }));
    }
    return this.images.get(url)!;
  }
  async render(doc: PosterDocument, settings: PosterSettings): Promise<{ canvas: HTMLCanvasElement; warnings: string[] }> {
    if (doc.generalFund) return this.renderGeneralFund(doc, settings);
    if (!doc.title.trim()) throw new Error('Enter a poster headline before downloading.');
    const format = POSTER_FORMATS[settings.format];
    const canvas = document.createElement('canvas');
    canvas.width = format.width; canvas.height = format.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Your browser cannot render posters.');
    await document.fonts?.ready;
    const warnings: string[] = [];
    const scale = canvas.width / 1080;
    ctx.scale(scale, scale);
    const width = 1080, height = canvas.height / scale;
    const margin = 64, contentWidth = width - margin * 2;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const brand = /^#[a-f0-9]{6}$/i.test(doc.color) ? doc.color : '#542488';
    const components = [1, 3, 5].map(index => parseInt(brand.slice(index, index + 2), 16));
    const lightBrand = components[0] * .299 + components[1] * .587 + components[2] * .114 > 150;
    const color = settings.style === 'color' && !lightBrand ? brand : '#222222';
    if (settings.style === 'color') { ctx.fillStyle = brand; ctx.fillRect(margin, 32, contentWidth, 8); }
    let y = margin;
    // Images are contained in a compact box occupying 20% of the page area.
    const contain = (image: HTMLImageElement, x: number, top: number, w: number, h: number) => {
      const ratio = Math.min(w / image.naturalWidth, h / image.naturalHeight);
      const iw = image.naturalWidth * ratio, ih = image.naturalHeight * ratio;
      ctx.drawImage(image, x + (w - iw) / 2, top + (h - ih) / 2, iw, ih);
    };
    const line = (value: string, size: number, weight = 'normal', fill = '#222222') => {
      ctx.font = `${weight} ${size}px Arial, sans-serif`; ctx.fillStyle = fill;
      ctx.fillText(value, width / 2, y); y += size * 1.35;
    };
    const wrap = (value: string, size: number, weight = 'normal'): string[] => {
      ctx.font = `${weight} ${size}px Arial, sans-serif`;
      const lines: string[] = [];
      for (const paragraph of value.split('\n')) {
        let current = '';
        for (const word of paragraph.split(/\s+/).filter(Boolean)) {
          if (ctx.measureText(word).width > contentWidth) {
            if (current) { lines.push(current); current = ''; }
            for (const char of word) {
              if (ctx.measureText(current + char).width > contentWidth) { lines.push(current); current = ''; }
              current += char;
            }
          } else if (ctx.measureText(current ? current + ' ' + word : word).width > contentWidth) {
            lines.push(current); current = word;
          } else current = current ? current + ' ' + word : word;
        }
        if (current) lines.push(current);
      }
      return lines;
    };
    if (!doc.published) line('DRAFT — NOT FOR DISTRIBUTION', 22, 'bold');
    if (settings.showBranding && doc.organization) {
      const names = wrap(doc.organization, 20);
      for (const name of names) line(name, 20);
      const logo = await this.image(posterAsset(doc.logo));
      if (logo) {
        ctx.save(); if (settings.style !== 'color') ctx.filter = 'grayscale(1)';
        contain(logo, width / 2 - 50, y, 100, 50); ctx.restore(); y += 60;
      }
    }
    if (settings.showImage) {
      const url = doc.image.startsWith('data:image/') ? doc.image : posterAsset(doc.image);
      const image = await this.image(url) || await this.image(posterAsset(doc.defaultImage));
      const imageHeight = height * 0.20;
      if (image) {
        ctx.save();
        ctx.filter = `${settings.style === 'minimal' || settings.grayscale ? 'grayscale(1)' : ''} ${settings.inkSaver ? 'brightness(1.12) contrast(.85)' : ''}`.trim() || 'none';
        contain(image, margin, y, contentWidth, imageHeight); ctx.restore(); y += imageHeight + 24;
      } else warnings.push('Image unavailable; this poster uses a text-only layout.');
    }
    const showQr = settings.showQr && doc.published && !!doc.url;
    const qrSpace = showQr ? 270 : 50;
    const bottom = height - margin - qrSpace - 30;
    const sections = [
      { text: doc.title, size: 46, weight: 'bold' },
      { text: doc.subtitle, size: 27, weight: 'normal' },
      { text: doc.details.join('\n'), size: 24, weight: 'normal' },
      { text: doc.description, size: 25, weight: 'normal' },
    ].filter(section => section.text);
    let factor = 1;
    const measure = () => sections.reduce((sum, s) => sum + wrap(s.text, s.size * factor, s.weight).length * s.size * factor * 1.35 + 16, 0);
    while (measure() > bottom - y && factor > .7) factor -= .025;
    if (measure() > bottom - y) throw new Error('This text is too long for the selected format. Shorten the headline or description, or hide the image.');
    for (const section of sections) {
      for (const row of wrap(section.text, section.size * factor, section.weight)) line(row, section.size * factor, section.weight, color);
      y += 16;
    }
    if (showQr) {
      if (!this.qr.has(doc.url)) this.qr.set(doc.url, toDataURL(doc.url, { width: 640, margin: 4, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } }));
      let qrImage: HTMLImageElement | null;
      try { qrImage = await this.image(await this.qr.get(doc.url)!); }
      catch { this.qr.delete(doc.url); throw new Error('Unable to generate the QR code. Please retry.'); }
      if (!qrImage) throw new Error('Unable to load the QR code. Please retry.');
      y = height - margin - qrSpace;
      ctx.save(); ctx.imageSmoothingEnabled = false;
      contain(qrImage, width / 2 - 96, y, 192, 192); ctx.restore(); y += 198;
      line(doc.cta, 24, 'bold');
      const link = wrap(doc.url, 17);
      if (link.length > 1) throw new Error('The published link is too long. Use the existing channel short link.');
      line(doc.url, 17);
    }
    y = height - 35;
    if (settings.showBranding) line('Powered by GiveAnywhere', 15, 'normal', '#555555');
    return { canvas, warnings };
  }
  /** General Fund-only template. Existing channel render paths remain unchanged. */
  private async renderGeneralFund(doc: PosterDocument, settings: PosterSettings): Promise<{ canvas: HTMLCanvasElement; warnings: string[] }> {
    const identity = doc.generalFund!;
    if (!doc.title.trim() || !doc.description.trim()) throw new Error('Enter a headline and complete mission summary.');
    if (doc.description.trim().split(/\s+/).length > 85) throw new Error('Keep the mission summary under 85 words so it remains readable. Use complete sentences.');
    const format = POSTER_FORMATS[settings.format];
    const canvas = document.createElement('canvas');
    canvas.width = format.width; canvas.height = format.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Your browser cannot render posters.');
    await document.fonts?.ready;
    const scale = canvas.width / 1080, width = 1080, height = canvas.height / scale;
    const margin = 54, usable = width - margin * 2;
    ctx.scale(scale, scale); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    const accent = settings.style === 'minimal' ? '#222222' : '#087947';
    const warnings = [...identity.warnings];
    const wrap = (value: string, size: number, maxWidth = usable, weight = 'normal') => {
      ctx.font = `${weight} ${size}px Arial, sans-serif`;
      const rows: string[] = [];
      for (const paragraph of value.split('\n')) {
        let row = '';
        for (const word of paragraph.split(/\s+/).filter(Boolean)) {
          if (ctx.measureText(word).width > maxWidth) throw new Error('A word or URL is too long to fit. Use a saved short donation link.');
          if (row && ctx.measureText(row + ' ' + word).width > maxWidth) { rows.push(row); row = ''; }
          row += (row ? ' ' : '') + word;
        }
        if (row) rows.push(row);
      }
      return rows;
    };
    let y = margin;
    const text = (value: string, size: number, weight = 'normal', color = '#202925', x = margin, maxWidth = usable) => {
      const rows = wrap(value, size, maxWidth, weight);
      ctx.fillStyle = color;
      for (const row of rows) { ctx.fillText(row, x, y); y += size * 1.32; }
    };
    const contain = (image: HTMLImageElement, x: number, top: number, w: number, h: number) => {
      const ratio = Math.min(w / image.naturalWidth, h / image.naturalHeight);
      const iw = image.naturalWidth * ratio, ih = image.naturalHeight * ratio;
      ctx.drawImage(image, x + (w - iw) / 2, top + (h - ih) / 2, iw, ih);
    };
    if (settings.showOrganizationLogo !== false && doc.logo) {
      const logo = await this.image(posterAsset(doc.logo));
      if (logo) { contain(logo, margin, y, 150, 58); y += 72; }
      else warnings.push('Organization logo unavailable.');
    }
    text(doc.organization, 34, 'bold'); y += 14;
    text('GENERAL FUND', 18, 'bold', accent); y += 9;
    text(doc.title, 42, 'bold'); y += 22;
    if (settings.showImage && settings.style !== 'minimal') {
      const imageUrl = doc.image.startsWith('data:image/') ? doc.image : posterAsset(doc.image);
      const photo = await this.image(imageUrl) || await this.image(posterAsset(doc.defaultImage));
      if (photo) {
        const imageHeight = height * .20;
        ctx.save(); ctx.filter = `${settings.grayscale ? 'grayscale(1)' : ''} ${settings.inkSaver ? 'brightness(1.12) contrast(.88)' : ''}`.trim() || 'none';
        contain(photo, margin, y, usable, imageHeight); ctx.restore(); y += imageHeight + 24;
      } else warnings.push('Image and default unavailable; using a text-only layout.');
    }
    text('OUR MISSION', 18, 'bold', accent); y += 9;
    text(doc.description, 25); y += 20;
    const separator = () => { ctx.strokeStyle = '#cbd5cf'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(margin, y); ctx.lineTo(width - margin, y); ctx.stroke(); y += 18; };
    separator(); text('ORGANIZATION INFORMATION', 18, 'bold', accent); y += 8;
    text('Legal name: ' + (identity.legalName || 'Not provided'), 21);
    text('EIN: ' + (identity.ein || 'Not provided'), 21);
    text('Address: ' + (identity.address || 'Not provided'), 21);
    if (settings.showWebsite !== false && identity.website) text('Website: ' + identity.website, 21);
    const footerY = height - margin - 68;
    const qrTop = footerY - 242;
    if (y > qrTop - 20) throw new Error('This content does not fit one page. Shorten the headline or mission, or hide the image. No text has been clipped.');
    y = qrTop - 18; separator();
    if (settings.showQr && doc.published && doc.url) {
      if (!this.qr.has(doc.url)) this.qr.set(doc.url, toDataURL(doc.url, { width: 800, margin: 4, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } }));
      const qr = await this.image(await this.qr.get(doc.url)!);
      if (!qr) throw new Error('Unable to render the donation QR code.');
      // 210/1080 * 8.5 = 1.65 inches on Letter, including the quiet zone.
      ctx.save(); ctx.imageSmoothingEnabled = false; contain(qr, margin, qrTop, 210, 210); ctx.restore();
      y = qrTop + 25; text('SCAN TO GIVE', 32, 'bold', accent, margin + 242, usable - 242);
      y += 12; text('Support our mission with a secure online donation.', 24, 'normal', '#202925', margin + 242, usable - 242);
      y += 15; text(doc.url, 18, 'normal', '#202925', margin + 242, usable - 242);
      if (y > footerY - 8) throw new Error('The donation URL is too long for the footer. Use the saved short link.');
    }
    const logo = await this.image(GENERAL_FUND_LOGO);
    if (!logo) throw new Error('The official GiveAnywhere logo is unavailable. Please retry.');
    ctx.save(); if (settings.style === 'minimal') ctx.filter = 'grayscale(1)';
    contain(logo, margin, footerY, 205, 60); ctx.restore();
    y = footerY + 15; text('Simplifying Fundraising, Amplifying Impact.', 19, 'normal', '#4b5650', margin + 245, usable - 245);
    return { canvas, warnings };
  }

  async export(canvas: HTMLCanvasElement, settings: PosterSettings): Promise<Blob> {
    const format = POSTER_FORMATS[settings.format];
    if (format.mm) {
      const pdf = new jsPDF({ unit: 'mm', format: [...format.mm], orientation: 'portrait', compress: true });
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, format.mm[0], format.mm[1]);
      return pdf.output('blob');
    }
    return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG export failed. Please retry.')), 'image/png'));
  }
}
