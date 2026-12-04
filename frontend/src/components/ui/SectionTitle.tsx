type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
  light?: boolean;
  titleId?: string;
};

export function SectionTitle({ eyebrow, title, description, number, light = false, titleId }: SectionTitleProps) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}`}>
      <div className="section-heading__copy">
        <p className="eyebrow"><span className="eyebrow__line" />{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
      {number && <span className="section-heading__number" aria-hidden="true">{number}</span>}
    </div>
  );
}
