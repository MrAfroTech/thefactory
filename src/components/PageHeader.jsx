export default function PageHeader({ eyebrow = 'Feature Fridays · Chicago', title, sub }) {
  return (
    <header className="page-header">
      <div className="page-brand">{eyebrow}</div>
      <div className="gold-rule" aria-hidden="true"><span className="ln" /><span className="diamond" /><span className="ln r" /></div>
      {title && <h1 className="page-title">{title}</h1>}
      {sub && <p className="page-sub">{sub}</p>}
    </header>
  );
}
