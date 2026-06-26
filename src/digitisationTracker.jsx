import { useEffect, useState, useMemo } from "react";

const SHEET_URL = "https://docs.google.com/spreadsheets/d/13Ib7VQZi2eHHJPONTn-dvgIu0cpoTWPURzODhY54tJA/export?format=csv&gid=1202363034";

function parseCsv(text) {
  const rows = text.trim().split(/\r?\n/).map(r => r.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/));
  if (!rows.length) return [];
  const headers = rows[0].map(h => h.trim().replace(/^"|"$/g, ""));
  return rows.slice(1).map(r => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = (r[i] || "").trim().replace(/^"|"$/g, ""); });
    return obj;
  });
}

function DigitisationTrackerTab({ gbifRecords }) {
  const [sheetData, setSheetData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(SHEET_URL)
      .then(res => {
        if (!res.ok) throw new Error(`Sheet load failed: ${res.status} ${res.statusText}`);
        return res.text();
      })
      .then(text => {
        const parsed = parseCsv(text);
        setSheetData(parsed);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const summary = useMemo(() => {
    if (!sheetData) return null;
    const total = sheetData.length;
    const withStatus = sheetData.filter(r => r.Status || r.status).length;
    const completed = sheetData.filter(r => (r.Status||r.status||"").toLowerCase().includes("done") || (r.Status||r.status||"").toLowerCase().includes("complete")).length;
    return { total, withStatus, completed };
  }, [sheetData]);

  return (
    <div style={{ animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Tracker source</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Google Sheet</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 6 }}>Public sheet linked from README.</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Loaded rows</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{summary ? summary.total : "—"}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 6 }}>Rows from the tracker sheet.</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Completed</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{summary ? summary.completed : "—"}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 6 }}>Rows marked done/complete.</div>
        </div>
      </div>

      {loading && <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Loading tracker sheet…</div>}
      {error && <div style={{ color: "#f19b41", fontSize: 14 }}>Sheet load error: {error}</div>}
      {sheetData && !loading && !error && (
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", padding: "12px 16px", background: "rgba(255,255,255,0.03)", fontSize: 11, textTransform: "uppercase", color: "rgba(255,255,255,0.45)", fontFamily: "'Roboto Mono',monospace" }}>
            {Object.keys(sheetData[0] || {}).slice(0,5).map(h => <div key={h}>{h}</div>)}
          </div>
          {sheetData.slice(0, 20).map((row, idx) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 12, color: "rgba(255,255,255,0.75)" }}>
              {Object.values(row).slice(0,5).map((cell, j) => <div key={j} style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{cell}</div>)}
            </div>
          ))}
          {sheetData.length > 20 && <div style={{ padding: "12px 16px", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Showing 20 of {summary.total} rows.</div>}
        </div>
      )}
    </div>
  );
}

export default DigitisationTrackerTab;
