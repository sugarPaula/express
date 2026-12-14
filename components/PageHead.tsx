type PageHeadProps = {
  eyebrow: string;
  title: string;
  desc: string;
};

export default function PageHead({ eyebrow, title, desc }: PageHeadProps) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="pagehead-desc">{desc}</p>
      </div>
    </div>
  );
}
