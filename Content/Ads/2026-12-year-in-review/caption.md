# 2026 in review: caption and claims

An organic Reel (and Story share) in English, for any time in December 2026. Every number on screen is explained in [Claims and evidence](#claims-and-evidence) below.

## Instagram caption (English)

```
Formanova 2026: the year in pieces 🖤

✨ 283 pieces listed in our first year
🌍 from 14 countries, with Italy at no. 1
🏆 porcelain, our top category (and Bleu Blanc, our favourite style)
🏡 231 pieces found new homes: more than 4 in every 5
👑 and our crown jewel: the 24K gold-plated jardinière

Thank you for being part of our first year 🤍 More pieces and stories in 2027.

🛒 formanovavintage.com (link in bio)
#FormanovaVintage #2026InReview #Antiques #VintageDecor #Vintage
```

## Instagram caption (Arabic, optional)

```
حصاد فورمانوفا 2026 🖤

✨ 283 قطعة عرضناها في أول سنة
🌍 من 14 دولة… وإيطاليا رقم 1
🏆 البورسلين كان نجم السنة (والبلو بلان الستايل المفضل)
🏡 231 قطعة لقت بيت جديد… أكتر من 4 من كل 5
👑 وجوهرة السنة: الجردينة المطلية بماء الذهب عيار 24

شكراً إنكم كنتوا معانا في أول سنة لينا 🤍
2027 فيها قطع وحكايات أكتر.

🛒 formanovavintage.com (اللينك في البايو)
#فورمانوفا #حصاد_2026 #أنتيكات #فينتاج #ديكور #FormanovaVintage
```

## Claims and evidence

The counts come from the owner's Shopify product export of 3 December 2026: 284 products, 65 active and 219 draft. The export itself is not in this repository because it holds private business data (costs, inventory). The counts and the rules behind them are in `Content/Production/src/data/campaigns/2026-12-year-in-review.json`.

| On screen | Evidence |
|---|---|
| «2026 · Our first year online» | The store's public catalogue begins with pieces created on 21–23 March 2026 |
| **283** pieces listed | Every product in the export except one empty placeholder (no photographs, price 0) |
| **14** countries, Italy no. 1 (31 pieces) | The origin named in each title. Italy 31 (Murano and Italian), France 19, Czech Republic 13 (Bohemian and Czech), England 9, Japan 9, Germany 7, China 5, Netherlands 5, Portugal 2, Greece 2, Belgium 1, Poland 1, India 1, Egypt 1. Words naming a theme or style rather than an origin (Spanish-themed, Greek goddess, Turkish coffee, chinoiserie, Satsuma, cloisonné) are not counted |
| Top categories: porcelain 95, vases 66, statues 33 · favourite style: Bleu Blanc 58 | The store's own product tags |
| **231** pieces found new homes, "more than 4 in every 5" | The owner's rule: every draft has sold (218), plus active listings with no stock left (13). 231 of 283 is 81.6% |
| The wall of 19 photographs and "+212 more" | 19 of the 231 sold pieces, each sold according to the export; 231 − 19 = 212 |
| "Our crown jewel": the 24K gold-plated jardinière | The brand's pick: the highest-priced product in the export (EGP 44,999.99), still available on 3 December |

**Before posting:**
- **The rule's edge case:** two drafts still show stock in the export (a Bohemian Czech crystal vase and a Bleu Blanc potiche). They count as sold under the rule. If they haven't sold, the true numbers are 229 found new homes and "+210 more".
- **Changing a number:** edit `stats` in `Content/Production/src/creatives/year-in-review/year-in-review.json` and run `npm run render -- YearInReview2026` (about 3 minutes).
