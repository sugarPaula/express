import Link from "next/link";

type CardProps = {
  icon: string;
  title: string;
  desc: string;
  href: string;
};

export default function Card({ icon, title, desc, href }: CardProps) {
  return (
    <Link className="card" href={href}>
      <div className="ico">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <span className="arrow">Explore →</span>
    </Link>
  );
}
