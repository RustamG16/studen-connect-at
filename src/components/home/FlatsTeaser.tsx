import { Link } from "react-router-dom";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { Button } from "@/components/ui/button";
import { publicText } from "@/i18n/en/public";
import { asset } from "@/lib/asset";
import photos from "../../../public/flats/examples/manifest.json";

const t = publicText.home.teaser;

export default function FlatsTeaser() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="type-title">{t.title}</h2>
          <p className="type-lead mt-3 text-ink">{t.lead}</p>
        </div>
        <Button asChild variant="pill-dark" size="lg">
          <Link to="/flats">{t.link}</Link>
        </Button>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 4xl:grid-cols-6">
        {t.items.map((item) => {
          const photo = photos.items[item.id as keyof typeof photos.items];
          return (
            <li key={item.id} data-reveal>
              <Link to="/flats" className="group block rounded-3xl bg-surface p-1.5 shadow-card transition-[transform,box-shadow] duration-300 hover:shadow-card-hover motion-safe:hover:-translate-y-1.5 md:p-2">
                <span className="relative block overflow-hidden rounded-2xl">
                  <img
                    src={asset(`/flats/examples/${photo.src600}`)}
                    srcSet={`${asset(`/flats/examples/${photo.src600}`)} 600w, ${asset(`/flats/examples/${photo.src1152}`)} 1152w`}
                    sizes="(min-width: 2200px) 16vw, (min-width: 768px) 32vw, 48vw"
                    width={600}
                    height={450}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                  <ExampleBadge kind="flat" className="absolute left-2 top-2 !px-2 !text-[10px] md:!text-xs" />
                </span>
                <span className="block px-2 py-2 text-sm font-bold md:text-base">{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
