import semanAntifreezePlan from "../assets/bundles/seman-antifreeze-plan.webp";
import semanBrakePlan from "../assets/bundles/seman-brake-plan.webp";
import aidlubeSpecialPlan from "../assets/bundles/aidlube-special-plan.webp";
import getMenuCategorySlug from "./classifyMenuCategory";

// طرح‌های فروش تأمین‌کننده‌ای که فقط جدول عکسی دارند: روی کارت محصولِ «سمن شیمی» و
// «ایدلوب» لینک «طرح فروش» همین عکس را در تب جدید باز می‌کند. بشکهٔ ۲۱۰ کیلویی ضدیخ در
// طرح نیست؛ کولانت پترولکس طرح عکسی خودش را در صفحهٔ طرح‌ها دارد (کارت بدون لینک).
export function getSupplierPlanImage(product) {
  if (product.brand === "ایدلوب") return aidlubeSpecialPlan;
  if (product.brand !== "سمن شیمی") return null;
  if (/210|۲۱۰/.test(String(product.volume || ""))) return null;

  const slug = getMenuCategorySlug(product);
  if (slug === "antifreeze") return semanAntifreezePlan;
  if (slug === "brake-fluid") return semanBrakePlan;
  return null;
}

export default getSupplierPlanImage;
