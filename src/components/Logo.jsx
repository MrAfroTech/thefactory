export default function Logo({ size = 'lg', as: Tag = 'div' }) {
  return (
    <Tag className={`ff-logo ff-logo-${size}`} aria-label="Feature Fridays">
      <span className="ff-logo-top" aria-hidden="true">Feature</span>
      <span className="ff-logo-script" aria-hidden="true">Fridays</span>
    </Tag>
  );
}
