import ClassicTemplate from "@/components/templates/classic/ClassicTemplate";
import ModernTemplate from "@/components/templates/modern/ModernTemplate";
import PremiumProTemplate from "@/components/templates/premium-pro/PremiumProTemplate";
import MinimalTemplate from "@/components/templates/minimal/MinimalTemplate";
import BoldTemplate from "@/components/templates/bold/BoldTemplate";

export default function TemplateRenderer({ business }: { business: any }) {
  const slug = business?.template?.slug || "classic";

  if (slug === "modern") return <ModernTemplate business={business} />;
  if (slug === "minimal") return <MinimalTemplate business={business} />;
  if (slug === "bold") return <BoldTemplate business={business} />;
  if (slug === "premium-pro") return <PremiumProTemplate business={business} />;

  return <ClassicTemplate business={business} />;
}
