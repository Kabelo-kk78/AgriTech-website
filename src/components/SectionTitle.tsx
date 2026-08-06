interface Props {
  subtitle?: string;
  title: string;
  highlight?: string;
  description?: string;
  center?: boolean;
}

export default function SectionTitle({ subtitle, title, highlight, description, center = true }: Props) {
  return (
    <div className={`section-title${center ? ' text-center' : ''}`}>
      {subtitle && <span className="section-subtitle">{subtitle}</span>}
      <h2>
        {title}{highlight ? <span className="green-accent"> {highlight}</span> : ''}
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}
