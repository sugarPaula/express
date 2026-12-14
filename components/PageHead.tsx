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
        <div style={{ color: "#606873" }}>{desc}</div>
      </div>
    </div>
  );
}
