import behtamBundle from "../../../assets/bundles/behtam-basket-20261208.webp";
import antifreezePlan from "../../../assets/bundles/petrolex-antifreeze-1kg-plan.webp";
import semanAntifreezePlan from "../../../assets/bundles/seman-antifreeze-plan.webp";
import brakePlan from "../../../assets/bundles/seman-brake-plan.webp";
import aidlubePlan from "../../../assets/bundles/aidlube-sales-plan.webp";
import aidlubeSpecialPlan from "../../../assets/bundles/aidlube-special-plan.webp";
import womPlan1 from "../../../assets/bundles/wom-oil-sales-plan-1.webp";
import womPlan2 from "../../../assets/bundles/wom-oil-sales-plan-2.webp";

// کارت‌های صفحه‌ی طرح فروش. images: جدول آماده‌ی طرح‌ها.
// محصولات طرح‌دار از روی brands خودکار وارد گروه می‌شن و برندی که اینجا نیست کارت خودش رو می‌گیره.
export const PROMOTION_GROUPS = [
  {
    id: "seman",
    brands: ["سمن شیمی", "پترولکس"],
    images: [
      {
        src: semanAntifreezePlan,
        width: 1080,
        height: 1350,
        alt: "جدول جشنواره فروش ضدیخ سمن شیمی: خرید نقدی ۴+۱ و چکی ۶+۱ (برای ۲۰ کیلویی کارتنی و برای ۱، ۲ و ۴ کیلویی کیلویی)، با قیمت پایه و قیمت نقدی و چکی هر چهار حجم ۱، ۲، ۴ و ۲۰ کیلویی",
      },
      {
        src: antifreezePlan,
        width: 1044,
        height: 521,
        alt: "طرح فروش ضدیخ ۱ کیلویی پترولکس: نقدی هر ۴ کارتن ۱ کارتن اشانتیون، چکی هر ۶ کارتن ۱ کارتن اشانتیون",
      },
      {
        src: brakePlan,
        width: 1634,
        height: 920,
        alt: "طرح فروش روغن ترمز سمن شیمی: نقدی هر ۳ کارتن ۱ کارتن اشانتیون و چکی هر ۴ کارتن ۱ کارتن اشانتیون؛ قیمت پایه ترمز آبی ۳۹۸ هزار و ترمز زرد ۳۵۱ هزار تومان",
      },
    ],
  },
  { id: "lookini", brands: ["لوکینی"], images: [] },
  { id: "behtam", brands: ["بهتام"], images: [
    { src: behtamBundle, width: 1392, height: 1121, alt: "جدول سبد ترکیبی بهتام: هشت قلم روغن موتور بهتام، روغن کمپرسور اکوتراک ۵۰ و کویر ۸۵W90 با تعداد کارتن و قیمت هر قلم؛ امکان نصف کردن سبد، یک کارتن ضدیخ لوکیچ ۲/۵ لیتری اشانتیون و جمع کل سبد ۲۰۵٬۰۹۵٬۰۰۰ تومان" },
  ] },
  {
    id: "aidlube",
    brands: ["ایدلوب"],
    images: [
      { src: aidlubeSpecialPlan, width: 1080, height: 1350, alt: "طرح فروش ویژه ایدلوب: خرید اعتباری تا تاریخ ۱۴۰۵/۱۰/۰۵ با تسویه آسان و منعطف با چهار فقره چک یک‌ماهه تا چهارماهه؛ شرایط پرداخت مناسب برای رفاه همکاران و مشتریان گرامی، کیفیت تضمینی، ارسال به‌موقع و پشتیبانی واقعی" },
      { src: aidlubePlan, width: 1920, height: 1080, alt: "شرایط فروش اعتباری ایدلوب: هر ۸ کارتن یک کارتن هدیه و شرایط هدیه عددی خرید زیر ۸ کارتن" },
    ],
  },
  {
    id: "wom-oil",
    brands: ["وم اویل"],
    images: [
      { src: womPlan1, width: 1920, height: 1080, alt: "شرایط فروش اعتباری وم اویل، روغن موتور 20W50 و دنده اتومات: هر ۵ کارتن یک کارتن هدیه و شرایط خرید زیر ۵ کارتن" },
      { src: womPlan2, width: 1920, height: 1080, alt: "شرایط فروش اعتباری وم اویل، روغن موتور 10W40، 5W40، 5W30، 0W20 و موتورسیکلت: هر ۶ کارتن یک کارتن هدیه و شرایط خرید زیر ۶ کارتن" },
    ],
  },
];
