"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, Download, FileText, Search, X } from "lucide-react";
import s from "@/app/bulletins/page.module.css";

function extractDocxParagraphs(buffer) {
  const view = new DataView(buffer);
  let end = -1;
  for (let offset = Math.max(0, view.byteLength - 65557); offset <= view.byteLength - 22; offset += 1) {
    if (view.getUint32(offset, true) === 0x06054b50) end = offset;
  }
  if (end < 0) throw new Error("This Word file could not be opened.");

  const decoder = new TextDecoder();
  const entries = view.getUint16(end + 10, true);
  let cursor = view.getUint32(end + 16, true);
  let documentEntry;
  for (let index = 0; index < entries; index += 1) {
    if (view.getUint32(cursor, true) !== 0x02014b50) break;
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const name = decoder.decode(new Uint8Array(buffer, cursor + 46, nameLength));
    if (name === "word/document.xml") documentEntry = { method, compressedSize, localOffset };
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  if (!documentEntry) throw new Error("This Word file does not contain a readable document.");

  const { method, compressedSize, localOffset } = documentEntry;
  const nameLength = view.getUint16(localOffset + 26, true);
  const extraLength = view.getUint16(localOffset + 28, true);
  const start = localOffset + 30 + nameLength + extraLength;
  const compressed = new Uint8Array(buffer, start, compressedSize);
  let xmlBytes;
  if (method === 0) xmlBytes = compressed;
  else if (method === 8 && typeof DecompressionStream !== "undefined") {
    // DOCX uses the raw DEFLATE stream inside a ZIP container.
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Response(stream).arrayBuffer().then((bytes) => parseDocumentXml(decoder.decode(bytes)));
  } else throw new Error("This browser cannot preview this Word document. Download it to read it.");
  return parseDocumentXml(decoder.decode(xmlBytes));
}

function parseDocumentXml(xml) {
  const document = new DOMParser().parseFromString(xml, "application/xml");
  if (document.querySelector("parsererror")) throw new Error("This Word file could not be read.");
  const paragraphs = [...document.getElementsByTagName("w:p")].map((paragraph, index) => {
    const text = [...paragraph.getElementsByTagName("w:t")].map((node) => node.textContent).join("");
    const style = paragraph.getElementsByTagName("w:pStyle")[0]?.getAttribute("w:val") ?? "";
    const isHeading = /^heading\s*\d/i.test(style);
    return { key: index, text, isHeading };
  }).filter((paragraph) => paragraph.text.trim());
  if (!paragraphs.length) throw new Error("This Word file has no readable text to preview.");
  return paragraphs;
}

export default function BulletinArchive({ years }) {
  const [expandedYears, setExpandedYears] = useState(() => new Set());
  const [filters, setFilters] = useState({ year: "all", month: "all", format: "all", query: "" });
  const [activeIssue, setActiveIssue] = useState(null);
  const [wordContent, setWordContent] = useState(null);
  const [wordState, setWordState] = useState("idle");
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const allIssues = useMemo(() => years.flatMap(({ year, issues }) => issues.map((issue) => ({ ...issue, year }))), [years]);
  const months = useMemo(() => [...new Set(allIssues.map((issue) => issue.month))], [allIssues]);
  const visibleYears = years.map(({ year, issues }) => ({
    year,
    issues: issues.filter((issue) => {
      const matchesMonth = filters.month === "all" || issue.month === filters.month;
      const matchesFormat = filters.format === "all" || issue.extension === filters.format;
      const matchesQuery = `${issue.month} ${year} ${issue.name}`.toLowerCase().includes(filters.query.trim().toLowerCase());
      return matchesMonth && matchesFormat && matchesQuery;
    }),
  })).filter(({ year, issues }) => issues.length && (filters.year === "all" || filters.year === year));

  useEffect(() => {
    if (!activeIssue) return undefined;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIssue(null);
      if (event.key === "Tab") {
        const focusable = [...(modalRef.current?.querySelectorAll("a[href], button:not([disabled]), iframe") ?? [])].filter((element) => element.getClientRects().length);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [activeIssue]);

  async function openIssue(issue) {
    setActiveIssue(issue);
    setWordContent(null);
    setWordState(issue.extension === "docx" ? "loading" : "idle");
    if (issue.extension !== "docx") return;
    try {
      const response = await fetch(issue.url);
      if (!response.ok) throw new Error("The Word document could not be loaded.");
      const paragraphs = await extractDocxParagraphs(await response.arrayBuffer());
      setWordContent(paragraphs);
      setWordState("ready");
    } catch (error) {
      setWordState(error.message || "The Word document could not be previewed.");
    }
  }

  function toggleYear(year) {
    setExpandedYears((previous) => {
      const next = new Set(previous);
      if (next.has(year)) next.delete(year);
      else next.add(year);
      return next;
    });
  }

  const updateFilter = (key) => (event) => setFilters((previous) => ({ ...previous, [key]: event.target.value }));
  const visibleCount = visibleYears.reduce((total, group) => total + group.issues.length, 0);

  return <>
    <div className={s.archiveTools}>
      <label className={s.searchBox}><Search size={16} /><span className={s.srOnly}>Search publications</span><input value={filters.query} onChange={updateFilter("query")} placeholder="Search publications" /></label>
      <label className={s.filterField}><span>Year</span><select value={filters.year} onChange={updateFilter("year")}><option value="all">All years</option>{years.map(({ year }) => <option key={year} value={year}>{year}</option>)}</select></label>
      <label className={s.filterField}><span>Month</span><select value={filters.month} onChange={updateFilter("month")}><option value="all">All months</option>{months.map((month) => <option key={month} value={month}>{month}</option>)}</select></label>
      <label className={s.filterField}><span>Format</span><select value={filters.format} onChange={updateFilter("format")}><option value="all">All formats</option><option value="pdf">PDF</option><option value="docx">Word</option></select></label>
      <span className={s.resultCount}>{visibleCount} {visibleCount === 1 ? "issue" : "issues"}</span>
    </div>

    {visibleYears.length ? visibleYears.map(({ year, issues }) => {
      const expanded = expandedYears.has(year);
      return <section className={s.yearGroup} key={year}>
        <button type="button" className={s.yearToggle} onClick={() => toggleYear(year)} aria-expanded={expanded} aria-controls={`issues-${year}`}>
          <span className={s.yearHeading}><span className={s.yearLabel}>{year}</span><span>{issues.length} {issues.length === 1 ? "publication" : "publications"}</span></span>
          <ChevronDown size={19} className={`${s.yearChevron} ${expanded ? s.yearChevronOpen : ""}`} />
        </button>
        {expanded && <div className={s.issueGrid} id={`issues-${year}`}>
          {issues.map((issue) => <button type="button" key={issue.name} className={s.issueCard} onClick={() => openIssue({ ...issue, year })} aria-label={`Read ${issue.month} ${year} bulletin in a preview modal`}>
            <span className={s.issueIcon}><FileText size={21} strokeWidth={1.6} /></span>
            <span className={s.issueMonth}>{issue.month}</span>
            <span className={s.issueMeta}><CalendarDays size={13} /> {year} <span className={issue.extension === "pdf" ? s.pdfTag : s.wordTag}>{issue.extension === "pdf" ? "PDF" : "WORD"}</span></span>
            <span className={s.issueAction}><FileText size={16} /></span>
          </button>)}
        </div>}
      </section>;
    }) : <div className={s.noResults}><Search size={20} /><p>No publications match these filters.</p><button type="button" onClick={() => setFilters({ year: "all", month: "all", format: "all", query: "" })}>Clear filters</button></div>}

    {activeIssue && <div className={s.modalBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIssue(null); }}>
      <section ref={modalRef} className={s.readerModal} role="dialog" aria-modal="true" aria-labelledby="reader-title">
        <header className={s.readerHeader}>
          <div><span className={s.readerEyebrow}>TTRGIG BULLETIN · {activeIssue.year}</span><h2 id="reader-title">{activeIssue.month} {activeIssue.year}</h2></div>
          <div className={s.readerActions}>
            {activeIssue.extension === "pdf" && <a className={s.downloadButton} href={activeIssue.url} download><Download size={16} /> Download PDF</a>}
            <a className={s.downloadIconButton} href={activeIssue.url} download aria-label={`Download ${activeIssue.month} ${activeIssue.year} ${activeIssue.extension.toUpperCase()}`}><Download size={17} /></a>
            <button ref={closeButtonRef} type="button" className={s.closeButton} onClick={() => setActiveIssue(null)} aria-label="Close document preview"><X size={19} /></button>
          </div>
        </header>
        <div className={s.readerBody}>
          {activeIssue.extension === "pdf" ? <iframe className={s.pdfFrame} src={activeIssue.url} title={`${activeIssue.month} ${activeIssue.year} bulletin`} /> : wordState === "loading" ? <div className={s.readerMessage}><span className={s.loadingMark} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</span><p>Opening Word document…</p></div> : wordState === "ready" ? <article className={s.wordDocument}>{wordContent.map((paragraph) => paragraph.isHeading ? <h3 key={paragraph.key}>{paragraph.text}</h3> : <p key={paragraph.key}>{paragraph.text}</p>)}</article> : <div className={s.readerMessage}><FileText size={28} /><p>{wordState}</p><a href={activeIssue.url} download><Download size={16} /> Download Word document</a></div>}
        </div>
      </section>
    </div>}
  </>;
}
