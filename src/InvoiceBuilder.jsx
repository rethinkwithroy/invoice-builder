import { useState } from "react";

const defaultItems = [
  { name: "Service name", description: "Description", qty: 2, rate: 100 },
  { name: "Service name", description: "Description", qty: 2, rate: 100 },
];

export default function InvoiceBuilder() {
  const [invoiceNum, setInvoiceNum] = useState("AB2324-01");
  const [issuedDate, setIssuedDate] = useState("2023-08-01");
  const [dueDate, setDueDate] = useState("2023-08-15");
  const [currency, setCurrency] = useState("USD");
  const [taxRate, setTaxRate] = useState(0);

  const [billedTo, setBilledTo] = useState({
    name: "Company Name",
    address: "Company address\nCity, Country - 00000",
    phone: "+0 (000) 123-4567",
  });

  const [from, setFrom] = useState({
    name: "Panda, Inc",
    address: "Business address\nCity, State, IN - 000 000",
    taxId: "TAX ID 00XXXXX1234X0XX",
  });

  const [items, setItems] = useState(defaultItems);
  const [memo, setMemo] = useState("Thank you for the business!");
  const [terms, setTerms] = useState("Please pay within 15 days of receiving this invoice.");
  const [footerTitle, setFooterTitle] = useState("Digital Product Designer, IN");
  const [footerPhone, setFooterPhone] = useState("+91 00000 00000");
  const [footerEmail, setFooterEmail] = useState("hello@email.com");
  const [editing, setEditing] = useState(true);

  const syms = { USD: "US$", EUR: "EUR", GBP: "GBP", INR: "INR", CAD: "CAD", AUD: "AUD" };
  const sym = syms[currency] || "US$";

  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;
  const fmt = (n) => n.toFixed(2);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  };

  const updateItem = (i, field, val) => {
    const u = [...items];
    u[i] = { ...u[i], [field]: val };
    setItems(u);
  };
  const addItem = () => setItems([...items, { name: "Service name", description: "Description", qty: 1, rate: 0 }]);
  const removeItem = (i) => items.length > 1 && setItems(items.filter((_, idx) => idx !== i));

  const getInvoiceHTML = () => `<!DOCTYPE html><html><head><title>Invoice #${invoiceNum}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',Arial,Helvetica,sans-serif;background:#F9FAFC;color:#1A1C21;width:595px;margin:0 auto;padding:0;position:relative;min-height:842px}
.page{width:595px;min-height:842px;position:relative;padding:32px 40px}
.header{display:flex;justify-content:space-between;align-items:center;height:48px}
.header-left h1{font-size:28px;font-weight:600;line-height:32px;text-transform:uppercase;color:#1A1C21}
.header-left .inv-num{font-size:11px;font-weight:500;line-height:16px;letter-spacing:0.03em;text-transform:uppercase;color:#5E6470}
.divider{width:100%;height:0;border:none;border-top:0.5px solid #D7DAE0;margin:0}
.info-row{display:flex;height:112px;border-bottom:0.5px solid #D7DAE0}
.info-col{flex:1;padding:14px 0}
.info-col+.info-col{border-left:0.5px solid #D7DAE0;padding-left:16px}
.info-label{font-size:10px;font-weight:600;line-height:14px;color:#1A1C21;margin-bottom:6px}
.info-val{font-size:10px;font-weight:600;line-height:14px;color:#5E6470}
.info-sub{font-size:10px;font-weight:400;line-height:14px;color:#5E6470;white-space:pre-line}
.table-header{display:flex;align-items:center;height:24px;margin-top:16px}
.table-header span{font-size:10px;font-weight:600;line-height:14px;color:#1A1C21}
.col-service{flex:1}.col-rate{width:80px;text-align:right}.col-qty{width:60px;text-align:left;padding-left:16px}.col-total{width:70px;text-align:right}
.row{padding:10px 0}
.row-main{display:flex;align-items:center}
.row-main .svc-name{font-size:10px;font-weight:600;line-height:14px;color:#1A1C21;flex:1}
.row-main .rate-val,.row-main .qty-val,.row-main .total-val{font-size:10px;font-weight:500;line-height:14px;color:#5E6470}
.row-main .rate-val{width:80px;text-align:right}.row-main .qty-val{width:60px;text-align:left;padding-left:16px}.row-main .total-val{width:70px;text-align:right}
.row-desc{display:flex;align-items:center;gap:6px;margin-top:4px}
.row-desc span{font-size:10px;font-weight:400;line-height:14px;color:#5E6470}
.summary-area{margin-top:10px;border-top:0.5px solid #D7DAE0}
.summary-row{display:flex;justify-content:flex-end;padding:10px 0 0 0}
.summary-row .s-label{font-size:10px;font-weight:600;line-height:14px;color:#1A1C21;width:95px}
.summary-row .s-val{font-size:10px;font-weight:500;line-height:14px;color:#5E6470;width:70px;text-align:right}
.summary-divider{width:203px;margin-left:auto;border-top:0.5px solid #D7DAE0;margin-top:10px}
.due-row{display:flex;align-items:center;padding:10px 0;border-top:1.5px solid #7C4DFF;border-bottom:1.5px solid #7C4DFF;width:203px;margin-left:auto;margin-top:10px}
.due-row .due-label{font-size:10px;font-weight:700;line-height:14px;color:#7241FA;flex:1}
.due-row .due-val{font-size:10px;font-weight:700;line-height:14px;color:#7241FA;text-align:right}
.memo-area{position:absolute;bottom:78px;left:40px;right:40px}
.memo-title{font-size:10px;font-weight:600;line-height:14px;color:#1A1C21;margin-bottom:4px}
.memo-terms{display:flex;align-items:flex-start;gap:6px}
.memo-icon{width:10px;height:10px;background:#8B919E;border-radius:2px;margin-top:2px;flex-shrink:0}
.memo-text{font-size:10px;font-weight:400;line-height:14px;color:#5E6470}
.footer-line{position:absolute;bottom:52px;left:40px;right:40px;border-top:0.5px solid #D7DAE0}
.footer{position:absolute;bottom:32px;left:40px;right:40px;display:flex;align-items:center;gap:16px;height:14px}
.footer span{font-size:10px;font-weight:500;line-height:14px;color:#5E6470}
.footer .f-title{flex:1}
.footer .f-sep{width:0;height:12px;border-left:0.5px solid #D7DAE0}
@media print{body{background:#F9FAFC;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:595px 842px;margin:0}}
</style></head><body><div class="page">
<div class="header"><div class="header-left"><h1>Invoice</h1><div class="inv-num">#${invoiceNum}</div></div></div>
<hr class="divider" style="margin-top:32px">
<div class="info-row">
<div class="info-col"><div class="info-label">Issued</div><div class="info-val">${formatDate(issuedDate)}</div><div style="margin-top:16px"><div class="info-label">Due</div><div class="info-val">${formatDate(dueDate)}</div></div></div>
<div class="info-col"><div class="info-label">Billed to</div><div class="info-val">${billedTo.name}</div><div class="info-sub">${billedTo.address}</div><div class="info-sub">${billedTo.phone}</div></div>
<div class="info-col"><div class="info-label">From</div><div class="info-val">${from.name}</div><div class="info-sub">${from.address}</div><div class="info-sub">${from.taxId}</div></div>
</div>
<div class="table-header"><span class="col-service">Service</span><span class="col-rate">Rate</span><span class="col-qty">Qty</span><span class="col-total">Line total</span></div>
<hr class="divider" style="margin-top:10px">
${items.map((item) => `<div class="row"><div class="row-main"><span class="svc-name">${item.name}</span><span class="rate-val">$${fmt(item.rate)}</span><span class="qty-val">${item.qty}</span><span class="total-val">$${fmt(item.qty * item.rate)}</span></div><div class="row-desc"><span>${item.description}</span></div></div>`).join('<hr class="divider">')}
<div class="summary-area">
<div class="summary-row"><span class="s-label">Subtotal</span><span class="s-val">$${fmt(subtotal)}</span></div>
<div class="summary-divider"></div>
<div class="summary-row"><span class="s-label">Tax (${taxRate}%)</span><span class="s-val">$${fmt(tax)}</span></div>
<div class="summary-divider"></div>
<div class="summary-row"><span class="s-label">Total</span><span class="s-val" style="color:#1A1C21">$${fmt(total)}</span></div>
<div class="due-row"><span class="due-label">Amount due</span><span class="due-val">${sym} ${fmt(total)}</span></div>
</div>
<div class="memo-area"><div class="memo-title">${memo}</div><div class="memo-terms"><div class="memo-icon"></div><span class="memo-text">${terms}</span></div></div>
<div class="footer-line"></div>
<div class="footer"><span class="f-title">${footerTitle}</span><span>${footerPhone}</span><span class="f-sep"></span><span>${footerEmail}</span></div>
</div></body></html>`;

  const handleDownloadPDF = () => {
    const html = getInvoiceHTML();
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    // Remove any existing print iframe
    const existing = document.getElementById("pdf-print-frame");
    if (existing) existing.remove();

    const iframe = document.createElement("iframe");
    iframe.id = "pdf-print-frame";
    iframe.style.position = "fixed";
    iframe.style.top = "-10000px";
    iframe.style.left = "-10000px";
    iframe.style.width = "595px";
    iframe.style.height = "842px";
    document.body.appendChild(iframe);

    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow.print();
        setTimeout(() => {
          URL.revokeObjectURL(url);
        }, 1000);
      }, 300);
    };
    iframe.src = url;
  };

  // Styles
  const colors = { bg: "#F9FAFC", dark: "#1A1C21", mid: "#5E6470", light: "#8B919E", border: "#D7DAE0", accent: "#7241FA", accentBorder: "#7C4DFF" };

  const inputStyle = (w) => ({
    fontFamily: "Inter, sans-serif", fontSize: "10px", lineHeight: "14px", color: colors.mid,
    border: editing ? "1px solid #E2E4E8" : "none", borderRadius: "3px",
    padding: editing ? "4px 6px" : "0", background: editing ? "#fff" : "transparent",
    width: w || "100%", outline: "none",
  });

  const labelStyle = { fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark, marginBottom: "6px" };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#E8EAED", minHeight: "100vh", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button onClick={() => setEditing(!editing)} style={{ padding: "8px 16px", fontSize: "12px", fontWeight: 600, fontFamily: "Inter, sans-serif", background: "#fff", border: "1px solid " + colors.border, borderRadius: "6px", cursor: "pointer", color: colors.dark }}>
          {editing ? "Preview" : "Edit"}
        </button>
        <select value={currency} onChange={e => setCurrency(e.target.value)} style={{ padding: "8px 12px", fontSize: "12px", fontFamily: "Inter, sans-serif", border: "1px solid " + colors.border, borderRadius: "6px", background: "#fff", color: colors.dark, cursor: "pointer" }}>
          {Object.keys(syms).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: colors.mid, fontFamily: "Inter, sans-serif" }}>
          <span>Tax:</span>
          <input type="number" min="0" max="100" step="0.5" value={taxRate} onChange={e => setTaxRate(parseFloat(e.target.value) || 0)}
            style={{ width: "48px", padding: "8px 6px", fontSize: "12px", fontFamily: "Inter, sans-serif", border: "1px solid " + colors.border, borderRadius: "6px", textAlign: "center", outline: "none" }} />
          <span>%</span>
        </div>
        <button onClick={handleDownloadPDF} style={{ padding: "8px 16px", fontSize: "12px", fontWeight: 600, fontFamily: "Inter, sans-serif", background: colors.accent, color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
          Download PDF
        </button>
      </div>

      {/* Invoice Page */}
      <div style={{ width: "595px", minHeight: "842px", background: colors.bg, position: "relative", padding: "32px 40px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", borderRadius: "4px" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "48px" }}>
          <div>
            <div style={{ fontSize: "28px", fontWeight: 600, lineHeight: "32px", textTransform: "uppercase", color: colors.dark }}>Invoice</div>
            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
              <span style={{ fontSize: "11px", fontWeight: 500, lineHeight: "16px", letterSpacing: "0.03em", textTransform: "uppercase", color: colors.mid }}>#</span>
              {editing ? (
                <input value={invoiceNum} onChange={e => setInvoiceNum(e.target.value)}
                  style={{ ...inputStyle("80px"), fontSize: "11px", fontWeight: 500, letterSpacing: "0.03em", textTransform: "uppercase" }} />
              ) : (
                <span style={{ fontSize: "11px", fontWeight: 500, lineHeight: "16px", letterSpacing: "0.03em", textTransform: "uppercase", color: colors.mid }}>{invoiceNum}</span>
              )}
            </div>
          </div>
        </div>

        {/* Divider after header */}
        <div style={{ width: "100%", borderTop: "0.5px solid " + colors.border, marginTop: "32px" }} />

        {/* Info row: Dates | Billed To | From */}
        <div style={{ display: "flex", borderBottom: "0.5px solid " + colors.border, minHeight: "112px" }}>
          {/* Dates */}
          <div style={{ flex: 1, padding: "14px 0" }}>
            <div style={labelStyle}>Issued</div>
            {editing ? (
              <input type="date" value={issuedDate} onChange={e => setIssuedDate(e.target.value)} style={inputStyle("120px")} />
            ) : (
              <div style={{ fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.mid }}>{formatDate(issuedDate)}</div>
            )}
            <div style={{ ...labelStyle, marginTop: "16px" }}>Due</div>
            {editing ? (
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={inputStyle("120px")} />
            ) : (
              <div style={{ fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.mid }}>{formatDate(dueDate)}</div>
            )}
          </div>

          {/* Billed To */}
          <div style={{ flex: 1, padding: "14px 0 14px 16px", borderLeft: "0.5px solid " + colors.border }}>
            <div style={labelStyle}>Billed to</div>
            {editing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <input value={billedTo.name} onChange={e => setBilledTo({...billedTo, name: e.target.value})} style={{ ...inputStyle(), fontWeight: 600 }} placeholder="Company Name" />
                <textarea value={billedTo.address} onChange={e => setBilledTo({...billedTo, address: e.target.value})} rows={2} style={{ ...inputStyle(), resize: "none" }} />
                <input value={billedTo.phone} onChange={e => setBilledTo({...billedTo, phone: e.target.value})} style={inputStyle()} />
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.mid }}>{billedTo.name}</div>
                <div style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid, whiteSpace: "pre-line" }}>{billedTo.address}</div>
                <div style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid }}>{billedTo.phone}</div>
              </div>
            )}
          </div>

          {/* From */}
          <div style={{ flex: 1, padding: "14px 0 14px 16px", borderLeft: "0.5px solid " + colors.border }}>
            <div style={labelStyle}>From</div>
            {editing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <input value={from.name} onChange={e => setFrom({...from, name: e.target.value})} style={{ ...inputStyle(), fontWeight: 600 }} placeholder="Your Company" />
                <textarea value={from.address} onChange={e => setFrom({...from, address: e.target.value})} rows={2} style={{ ...inputStyle(), resize: "none" }} />
                <input value={from.taxId} onChange={e => setFrom({...from, taxId: e.target.value})} style={inputStyle()} />
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.mid }}>{from.name}</div>
                <div style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid, whiteSpace: "pre-line" }}>{from.address}</div>
                <div style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid }}>{from.taxId}</div>
              </div>
            )}
          </div>
        </div>

        {/* Table Header */}
        <div style={{ display: "flex", alignItems: "center", padding: "16px 0 10px 0" }}>
          <span style={{ flex: 1, fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>Service</span>
          <span style={{ width: "80px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark, textAlign: "right" }}>Rate</span>
          <span style={{ width: "60px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark, textAlign: "left", paddingLeft: "16px" }}>Qty</span>
          <span style={{ width: "70px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark, textAlign: "right" }}>Line total</span>
        </div>
        <div style={{ borderTop: "0.5px solid " + colors.border }} />

        {/* Items */}
        {items.map((item, i) => (
          <div key={i}>
            <div style={{ padding: "10px 0" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {editing ? (
                  <input value={item.name} onChange={e => updateItem(i, "name", e.target.value)}
                    style={{ ...inputStyle(), flex: 1, fontWeight: 600, color: colors.dark }} />
                ) : (
                  <span style={{ flex: 1, fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>{item.name}</span>
                )}
                {editing ? (
                  <input type="number" min="0" step="0.01" value={item.rate} onChange={e => updateItem(i, "rate", parseFloat(e.target.value) || 0)}
                    style={{ ...inputStyle("70px"), textAlign: "right" }} />
                ) : (
                  <span style={{ width: "80px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid, textAlign: "right" }}>${fmt(item.rate)}</span>
                )}
                {editing ? (
                  <input type="number" min="0" value={item.qty} onChange={e => updateItem(i, "qty", parseInt(e.target.value) || 0)}
                    style={{ ...inputStyle("40px"), textAlign: "center", marginLeft: "8px" }} />
                ) : (
                  <span style={{ width: "60px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid, textAlign: "left", paddingLeft: "16px" }}>{item.qty}</span>
                )}
                <span style={{ width: "70px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid, textAlign: "right" }}>${fmt(item.qty * item.rate)}</span>
                {editing && (
                  <span onClick={() => removeItem(i)} style={{ marginLeft: "6px", cursor: "pointer", fontSize: "12px", color: colors.light, width: "16px", textAlign: "center" }}>x</span>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
                {editing ? (
                  <input value={item.description} onChange={e => updateItem(i, "description", e.target.value)}
                    style={{ ...inputStyle("200px"), fontWeight: 400 }} />
                ) : (
                  <span style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid }}>{item.description}</span>
                )}
              </div>
            </div>
            {i < items.length - 1 && <div style={{ borderTop: "0.5px solid " + colors.border }} />}
          </div>
        ))}

        {editing && (
          <div onClick={addItem} style={{ padding: "8px 0", fontSize: "10px", fontWeight: 500, color: colors.accent, cursor: "pointer" }}>+ Add item</div>
        )}

        {/* Summary */}
        <div style={{ borderTop: "0.5px solid " + colors.border, marginTop: "10px" }}>
          {/* Subtotal */}
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 0 0 0" }}>
            <span style={{ width: "95px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>Subtotal</span>
            <span style={{ width: "70px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid, textAlign: "right" }}>${fmt(subtotal)}</span>
          </div>
          <div style={{ width: "203px", marginLeft: "auto", borderTop: "0.5px solid " + colors.border, marginTop: "10px" }} />

          {/* Tax */}
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 0 0 0" }}>
            <span style={{ width: "95px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>Tax ({taxRate}%)</span>
            <span style={{ width: "70px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid, textAlign: "right" }}>${fmt(tax)}</span>
          </div>
          <div style={{ width: "203px", marginLeft: "auto", borderTop: "0.5px solid " + colors.border, marginTop: "10px" }} />

          {/* Total */}
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 0 0 0" }}>
            <span style={{ width: "95px", fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>Total</span>
            <span style={{ width: "70px", fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.dark, textAlign: "right" }}>${fmt(total)}</span>
          </div>

          {/* Amount Due */}
          <div style={{
            display: "flex", alignItems: "center", padding: "10px 0",
            borderTop: "1.5px solid " + colors.accentBorder, borderBottom: "1.5px solid " + colors.accentBorder,
            width: "203px", marginLeft: "auto", marginTop: "10px"
          }}>
            <span style={{ flex: 1, fontSize: "10px", fontWeight: 700, lineHeight: "14px", color: colors.accent }}>Amount due</span>
            <span style={{ fontSize: "10px", fontWeight: 700, lineHeight: "14px", color: colors.accent, textAlign: "right" }}>{sym} {fmt(total)}</span>
          </div>
        </div>

        {/* Memo */}
        <div style={{ position: "absolute", bottom: "78px", left: "40px", right: "40px" }}>
          {editing ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <input value={memo} onChange={e => setMemo(e.target.value)} style={{ ...inputStyle(), fontWeight: 600, color: colors.dark }} />
              <div style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                <div style={{ width: "10px", height: "10px", background: colors.light, borderRadius: "2px", marginTop: "2px", flexShrink: 0 }} />
                <input value={terms} onChange={e => setTerms(e.target.value)} style={inputStyle()} />
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{ fontSize: "10px", fontWeight: 600, lineHeight: "14px", color: colors.dark }}>{memo}</div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                <div style={{ width: "10px", height: "10px", background: colors.light, borderRadius: "2px", marginTop: "2px", flexShrink: 0 }} />
                <span style={{ fontSize: "10px", fontWeight: 400, lineHeight: "14px", color: colors.mid }}>{terms}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer line */}
        <div style={{ position: "absolute", bottom: "52px", left: "40px", right: "40px", borderTop: "0.5px solid " + colors.border }} />

        {/* Footer */}
        <div style={{ position: "absolute", bottom: "32px", left: "40px", right: "40px", display: "flex", alignItems: "center", gap: "16px", height: "14px" }}>
          {editing ? (
            <>
              <input value={footerTitle} onChange={e => setFooterTitle(e.target.value)} style={{ ...inputStyle(), flex: 1, fontWeight: 500 }} />
              <input value={footerPhone} onChange={e => setFooterPhone(e.target.value)} style={{ ...inputStyle("90px"), fontWeight: 500 }} />
              <div style={{ width: "0px", height: "12px", borderLeft: "0.5px solid " + colors.border }} />
              <input value={footerEmail} onChange={e => setFooterEmail(e.target.value)} style={{ ...inputStyle("90px"), fontWeight: 500 }} />
            </>
          ) : (
            <>
              <span style={{ flex: 1, fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid }}>{footerTitle}</span>
              <span style={{ fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid }}>{footerPhone}</span>
              <div style={{ width: "0px", height: "12px", borderLeft: "0.5px solid " + colors.border }} />
              <span style={{ fontSize: "10px", fontWeight: 500, lineHeight: "14px", color: colors.mid }}>{footerEmail}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}