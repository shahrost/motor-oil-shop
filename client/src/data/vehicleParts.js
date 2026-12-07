import { Barrel, Cog, Droplets, Funnel, Settings2, Snowflake, Thermometer } from "lucide-react";

// دسته‌های دکمه‌های صفحه‌ی خودرو. specific یعنی محصولش مخصوص خودروئه و فقط
// از لینک‌های ایمپورت اکسل (productLinks) میاد؛ بقیه (ضدیخ، آب رادیاتور،
// شیشه‌شور) اگه لینک مشخص نداشته باشن همه‌ی محصولات فعال اون دسته نشون داده می‌شن.
// «روغن گیربکس» دو دسته‌ی منو (روغن دنده اتوماتیک و روغن دنده) را با هم می‌گیرد.
const VEHICLE_PARTS = [
  { key: "oil", icon: Barrel },
  { key: "filter", icon: Funnel, slug: null, specific: true },
  { key: "gearboxFilter", icon: Cog, slug: "gearbox-filter", specific: true },
  { key: "gearboxOil", icon: Settings2, slugs: ["automatic-transmission", "gear-oil"], specific: true },
  { key: "antifreeze", icon: Snowflake, slug: "antifreeze" },
  { key: "coolant", icon: Thermometer, slug: "coolant" },
  { key: "washer", icon: Droplets, slug: "windshield-washer" },
];

export default VEHICLE_PARTS;
