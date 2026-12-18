function getBuyQty(promotion, paymentType) {
  return Number((paymentType === "cash" ? promotion?.buyQtyCash : promotion?.buyQtyCheck) || promotion?.buyQty || 0);
}

export function hasActivePromotion(promotion) {
  return Boolean(promotion?.isActive && (getBuyQty(promotion, "cash") > 0 || getBuyQty(promotion, "check") > 0));
}

// در طرح‌های پلکانی، زیر حدنصاب هدیه عددی و از حدنصاب به بالا هدیه کارتنی است.
export function calcPromotionGiftDetails(promotion, orderType, quantity, paymentType) {
  const none = { giftQty: 0, giftUnit: "carton" };
  const qty = Number(quantity);
  if (!hasActivePromotion(promotion) || orderType !== "carton" || !Number.isSafeInteger(qty) || qty < 1 || qty < Number(promotion.minQty || 0)) return none;
  const buy = getBuyQty(promotion, paymentType);
  const gift = Number((paymentType === "cash" ? promotion.giftQtyCash : promotion.giftQtyCheck) || 0);
  if (!(buy > 0) || !(gift > 0)) return none;
  if (qty >= buy) return { giftQty: Math.floor(qty / buy) * gift, giftUnit: "carton" };

  const rules = paymentType === "check" ? promotion.belowThresholdRulesCheck : promotion.belowThresholdRulesCash;
  let remainder = qty;
  let giftQty = 0;
  for (const rule of [...(rules || [])].sort((a, b) => b.buyQty - a.buyQty)) {
    if (!(rule.buyQty > 0) || !(rule.giftQty > 0)) continue;
    giftQty += Math.floor(remainder / rule.buyQty) * rule.giftQty;
    remainder %= rule.buyQty;
  }
  return { giftQty, giftUnit: giftQty > 0 ? "number" : "carton" };
}

export function calcPromotionGift(...args) {
  return calcPromotionGiftDetails(...args).giftQty;
}

function getGiftQty(promotion, paymentType) {
  return Number((paymentType === "cash" ? promotion?.giftQtyCash : promotion?.giftQtyCheck) || 0);
}

// شرایط پرداخت هر برند طرح‌دار جدا است: طرح ویژهٔ ایدلوب (۱۴۰۵/۱۰) چک ۱ تا ۴ ماهه، بقیه متن عمومی
export function getPromotionTermsKey(promotion) {
  return promotion?.supplierPlan === "aidlube-1405-08"
    ? "common.promotion.paymentTermsAidlube"
    : "common.promotion.paymentTerms";
}

export function getPromotionRuleLines(promotion, t) {
  if (!hasActivePromotion(promotion)) return [];

  const cartonLabel = t("common.orderUnit.carton");
  const every = t("common.promotion.every");
  const gift = t("common.promotion.gift");

  const rule = (buy, giftQty) =>
    `${every} ${buy} ${cartonLabel}، ${giftQty} ${cartonLabel} ${gift}`;

  const cashBuy = getBuyQty(promotion, "cash");
  const checkBuy = getBuyQty(promotion, "check");
  const cashQty = getGiftQty(promotion, "cash");
  const checkQty = getGiftQty(promotion, "check");

  const lines = [];

  if (promotion.supplierPlan) {
    lines.push(`${t(getPromotionTermsKey(promotion))}: ${rule(checkBuy, checkQty)}`);
    const rules = promotion.belowThresholdRulesCheck || [];
    if (rules.length) {
      lines.push(`${t("common.promotion.below")} ${checkBuy} ${cartonLabel}: ${rules.map((step) =>
        `${every} ${step.buyQty} ${cartonLabel}، ${step.giftQty} ${t("common.orderUnit.number")} ${gift}`,
      ).join("؛ ")}`);
    }
    return lines;
  }

  if (cashQty && cashQty === checkQty && cashBuy === checkBuy) {
    lines.push(rule(cashBuy, cashQty));
  } else {
    if (cashBuy && cashQty) {
      lines.push(`${t("common.paymentType.cash")}: ${rule(cashBuy, cashQty)}`);
    }

    if (checkBuy && checkQty) {
      lines.push(`${t("common.paymentType.check")}: ${rule(checkBuy, checkQty)}`);
    }
  }

  const minQty = Number(promotion.minQty || 0);
  if (minQty) {
    lines.push(`${t("common.promotion.minOrder")} ${minQty} ${cartonLabel}`);
  }

  return lines;
}
