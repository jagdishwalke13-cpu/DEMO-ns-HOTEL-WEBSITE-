import Image from "next/image";
import type { MenuCategory } from "@/config/hotel";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

interface RestaurantMenuProps {
  categories: MenuCategory[];
}

export function RestaurantMenu({ categories }: RestaurantMenuProps) {
  // Hide menu section from public display until owner supplies verified dishes & prices
  if (categories.length === 0) {
    return null;
  }

  return (
    <section
      id="restaurant-menu"
      aria-labelledby="menu-heading"
      className="nd-section border-t border-[#F5F1E8]/10 bg-[#101010]"
    >
      <Container>
        <SectionHeading
          headingId="menu-heading"
          eyebrow="CURATED MENU"
          title="Fine Dining Selections"
        />

        <div className="mt-10 space-y-12">
          {categories.map((category) => (
            <div key={category.id} className="space-y-6">
              <h3 className="font-serif text-2xl text-[#E3C477]">
                {category.name}
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {category.dishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="nd-card flex items-start gap-4 p-5"
                  >
                    {dish.image ? (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[2px] border border-[#F5F1E8]/10">
                        <Image
                          src={dish.image}
                          alt={dish.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-lg text-[#FFFFFF]">
                          {dish.name}
                        </h4>
                        {dish.priceInr !== undefined &&
                        dish.priceInr !== null ? (
                          <span className="text-sm font-medium text-[#E3C477]">
                            ₹{dish.priceInr.toLocaleString("en-IN")}
                          </span>
                        ) : null}
                      </div>
                      {dish.description ? (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E8]/70">
                          {dish.description}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
