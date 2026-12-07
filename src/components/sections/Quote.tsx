import { calculator } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceCalculator } from "@/components/quote/PriceCalculator";

export function Quote() {
  return (
    <section id="cotiza" aria-labelledby="cotiza-title" className="py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          id="cotiza-title"
          eyebrow={calculator.eyebrow}
          title={calculator.title}
          description={calculator.description}
        />
        <div data-reveal className="mt-12">
          <PriceCalculator />
        </div>
      </div>
    </section>
  );
}
