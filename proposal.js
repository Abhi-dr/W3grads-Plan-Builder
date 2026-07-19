/* ============================================================
   W3grads - client-side proposal PDF generator
   ------------------------------------------------------------
   Builds a fresh proposal PDF in the browser (no dependencies,
   no server). It contains the commercial proposal only:
   pricing, how we execute, and our coding platform.
   It deliberately does NOT include the delivery curriculum.
   ============================================================ */
(function (global) {
  "use strict";

  const PAGE_W = 595, PAGE_H = 842, M = 56;
  const CONTENT_W = PAGE_W - M * 2;
  const BRAND = "0.176 0.133 0.776"; // rgb(45,34,198)
  const GREY = "0.42 0.45 0.55";

  /* PDF text must be WinAnsi-safe, so fold anything exotic down to ASCII. */
  function sanitize(s) {
    return String(s == null ? "" : s)
      .replace(/₹\s?/g, "INR ")   // rupee sign
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, "-")
      .replace(/×/g, "x")
      .replace(/[•·]/g, "-")
      .replace(/→/g, "->")
      .replace(/[^\x20-\x7E]/g, "");
  }
  const esc = (s) => sanitize(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const widthOf = (s, size, bold) => sanitize(s).length * size * (bold ? 0.55 : 0.5);

  function wrap(s, size, bold, maxW) {
    const words = sanitize(s).split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    for (const w of words) {
      const t = line ? line + " " + w : w;
      if (widthOf(t, size, bold) > maxW && line) { lines.push(line); line = w; }
      else line = t;
    }
    if (line) lines.push(line);
    return lines.length ? lines : [""];
  }

  function Doc() {
    this.pages = [];
    this.cur = "";
    this.y = 0;
    this.newPage();
  }
  Doc.prototype.newPage = function () {
    if (this.cur) this.pages.push(this.cur);
    this.cur = "";
    this.y = PAGE_H - M;
  };
  Doc.prototype.need = function (h) { if (this.y - h < M + 24) this.newPage(); };
  Doc.prototype.rect = function (x, y, w, h, color) {
    this.cur += `${color} rg\n${x} ${y} ${w} ${h} re f\n0 0 0 rg\n`;
  };
  Doc.prototype.line = function (str, opts) {
    const o = opts || {};
    const size = o.size || 10.5, bold = !!o.bold, x = o.x != null ? o.x : M;
    if (o.color) this.cur += `${o.color} rg\n`;
    this.cur += `BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${this.y} Td (${esc(str)}) Tj ET\n`;
    if (o.color) this.cur += `0 0 0 rg\n`;
  };
  Doc.prototype.text = function (str, opts) {
    const o = opts || {};
    const size = o.size || 10.5, bold = !!o.bold, lead = o.lead || size * 1.45;
    const x = o.x != null ? o.x : M;
    const maxW = o.maxW != null ? o.maxW : CONTENT_W - (x - M);
    const lines = wrap(str, size, bold, maxW);
    for (const ln of lines) {
      this.need(lead);
      this.line(ln, { size: size, bold: bold, x: x, color: o.color });
      this.y -= lead;
    }
  };
  Doc.prototype.gap = function (h) { this.y -= h; };
  Doc.prototype.section = function (title) {
    this.need(48);
    this.gap(10);
    this.rect(M, this.y + 3, 22, 3, BRAND);
    this.gap(16);
    this.text(title, { size: 13, bold: true, color: BRAND });
    this.gap(4);
  };
  /* label left, value right-aligned on the same baseline */
  Doc.prototype.kv = function (label, value, opts) {
    const o = opts || {};
    const size = o.size || 10.5;
    this.need(size * 1.6);
    this.line(label, { size: size, x: M, color: o.muted ? GREY : null });
    const v = sanitize(value);
    const vx = PAGE_W - M - widthOf(v, size, true);
    this.line(v, { size: size, bold: true, x: vx });
    this.y -= size * 1.6;
  };
  Doc.prototype.bullet = function (str) {
    this.need(16);
    this.line("-", { size: 10.5, x: M, color: BRAND, bold: true });
    this.text(str, { size: 10.5, x: M + 14 });
  };
  Doc.prototype.build = function () {
    if (this.cur) this.pages.push(this.cur);
    const objs = [];
    const n = this.pages.length;
    const kids = [];
    for (let i = 0; i < n; i++) kids.push(`${5 + 2 * i} 0 R`);
    objs[1] = `<< /Type /Catalog /Pages 2 0 R >>`;
    objs[2] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${n} >>`;
    objs[3] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;
    objs[4] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`;
    for (let i = 0; i < n; i++) {
      const pageNum = 5 + 2 * i, contNum = 6 + 2 * i;
      objs[pageNum] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contNum} 0 R >>`;
      const c = this.pages[i];
      objs[contNum] = `<< /Length ${c.length} >>\nstream\n${c}\nendstream`;
    }
    let out = "%PDF-1.4\n";
    const offsets = [];
    for (let i = 1; i < objs.length; i++) {
      offsets[i] = out.length;
      out += `${i} 0 obj\n${objs[i]}\nendobj\n`;
    }
    const xref = out.length;
    const size = objs.length;
    out += `xref\n0 ${size}\n0000000000 65535 f \n`;
    for (let i = 1; i < size; i++) out += String(offsets[i] || 0).padStart(10, "0") + " 00000 n \n";
    out += `trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return out;
  };

  const EXECUTION_STEPS = [
    ["On-campus delivery", "Structured classroom sessions by vetted industry trainers, mapped to a weekly plan agreed with your department."],
    ["Daily practice on our platform", "Every student practices curated problems daily, with individual progress tracked throughout the program."],
    ["Weekly assessments and contests", "Regular tests and published leaderboards keep the batch competitive and accountable."],
    ["Mentorship and doubt support", "Ongoing mentoring, code reviews and doubt-clearing sessions between classes."],
    ["Reporting to your placement cell", "Clear, per-student progress reports so your TPO always knows where the batch stands."],
  ];

  const PLATFORM_POINTS = [
    "We run every program on our own coding platform, built and maintained in-house.",
    "Regular coding contests are conducted on the platform, with published leaderboards to keep the batch competitive.",
    "Practice sheets and question sets are written by our own team and curated to placement patterns, not copied from public sources.",
    "Students code and submit directly on the platform, so daily practice and consistency are measurable.",
    "Every student is monitored individually, and progress reports are shared with your training and placement cell.",
  ];

  /**
   * data = {
   *   college, contactName, email, phone,
   *   programTitle, configRows: [[label, value]],
   *   pricingRows: [[label, value]], headline: {label, value}, note
   * }
   */
  function buildProposal(data) {
    const d = new Doc();

    // Brand band
    d.rect(0, PAGE_H - 96, PAGE_W, 96, BRAND);
    d.y = PAGE_H - 46;
    d.line("W3grads", { size: 22, bold: true, x: M, color: "1 1 1" });
    d.y = PAGE_H - 68;
    d.line("Training & Placement Proposal", { size: 11.5, x: M, color: "1 1 1" });
    const dateStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const dw = widthOf(dateStr, 10, false);
    d.line(dateStr, { size: 10, x: PAGE_W - M - dw, color: "1 1 1" });
    d.y = PAGE_H - 130;

    // Prepared for
    d.section("Prepared for");
    d.kv("College / Institute", data.college || "-");
    d.kv("Contact person", data.contactName || "-");
    d.kv("Email", data.email || "-");
    d.kv("Phone", data.phone || "-");

    // Program
    d.section("Program");
    d.text(data.programTitle || "", { size: 12, bold: true });
    d.gap(6);
    (data.configRows || []).forEach((r) => d.kv(r[0], r[1]));

    // Pricing
    d.section("Pricing");
    (data.pricingRows || []).forEach((r) => d.kv(r[0], r[1]));
    if (data.headline) {
      d.gap(8);
      d.need(38);
      d.rect(M, d.y - 10, CONTENT_W, 34, "0.93 0.94 0.99");
      d.y += 8;
      d.line(data.headline.label, { size: 11, bold: true, x: M + 14 });
      const hv = sanitize(data.headline.value);
      d.line(hv, { size: 15, bold: true, x: PAGE_W - M - 14 - widthOf(hv, 15, true), color: BRAND });
      d.y -= 34;
    }
    d.gap(6);
    d.text(data.note || "This is an indicative estimate. The final quote is confirmed on a short scope call.", { size: 9.5, color: GREY });

    // Execution
    d.section("How we execute");
    EXECUTION_STEPS.forEach((s, i) => {
      d.need(40);
      d.text(`${i + 1}. ${s[0]}`, { size: 11, bold: true });
      d.text(s[1], { size: 10, x: M + 14, color: GREY });
      d.gap(6);
    });

    // Platform
    d.section("Our coding platform");
    d.text("Every engagement includes access to our own coding platform. It is where the batch practices, competes and gets measured.", { size: 10.5 });
    d.gap(8);
    PLATFORM_POINTS.forEach((p) => { d.bullet(p); d.gap(3); });

    // Next steps
    d.section("What happens next");
    d.text("Our team will reach out within 24 hours to confirm the scope, agree the delivery calendar with your department, and share the final agreement. Training can typically begin within two weeks of confirmation.", { size: 10.5 });

    d.section("Get in touch");
    d.kv("Email", "piyush@w3grads.com");
    d.kv("Email", "team@theangaarbatch.in");
    d.kv("Phone", "+91 8447229204");

    d.gap(14);
    d.text("W3grads  |  piyush@w3grads.com  |  +91 8447229204  |  Estimate valid for 30 days from the date above.", { size: 9, color: GREY });

    return d.build();
  }

  function downloadProposal(data) {
    const pdf = buildProposal(data);
    // Latin-1 safe: sanitize() guarantees ASCII, so char codes map 1:1 to bytes.
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safe = sanitize(data.college || "College").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "College";
    a.href = url;
    a.download = `W3grads-Proposal-${safe}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  global.W3Proposal = { build: buildProposal, download: downloadProposal };
})(window);
