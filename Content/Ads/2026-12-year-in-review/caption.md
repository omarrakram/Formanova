# 2026 in review: caption and claims

An organic Reel (and Story share), for any time in December 2026. Every number on screen is explained in [Claims and evidence](#claims-and-evidence) below.

## Instagram caption (Arabic)

```
حصاد فورمانوفا 2026 🖤
سنتنا… في أرقام:

✨ أكتر من 69 قطعة فريدة عرضناها
🌍 من 11 دولة… وإيطاليا رقم 1
🏆 البورسلين كان نجم السنة
🏡 أكتر من 19 قطعة لقت بيت جديد
👑 وجوهرة السنة: الجردينة المطلية بماء الذهب عيار 24

شكراً إنكم كنتوا معانا في أول سنة لموقعنا 🤍
2027 فيها قطع وحكايات أكتر… خليكم قريبين.

🛒 formanovavintage.com (اللينك في البايو)
#فورمانوفا #حصاد_2026 #أنتيكات #فينتاج #ديكور #FormanovaVintage
```

## Instagram caption (English, optional)

```
Formanova 2026, in numbers 🖤

✨ 69+ one-of-a-kind pieces
🌍 from 11 countries, with Italy at no. 1
🏆 porcelain, our top category
🏡 19+ pieces found new homes
👑 and our piece of the year: the 24K gold-plated jardinière

Thank you for our first year online 🤍 More pieces and stories in 2027.

🛒 formanovavintage.com (link in bio)
#FormanovaVintage #2026InReview #Antiques #VintageDecor
```

## Claims and evidence

All counts are recorded, piece by piece, in `Content/Production/src/data/campaigns/2026-12-year-in-review.json`. They come from two sources:

- **The store catalogue:** the public catalogue at formanovavintage.com, read at 16:16 UTC on 3 December 2026.
- **The campaign checks:** the product checks recorded for this year's campaigns on 30 October, 6 November, 21 November and 27 November.

| On screen | Evidence |
|---|---|
| «2026 · أول سنة لموقعنا» (our first year online) | The store's catalogue begins with pieces created on 21–23 March 2026 |
| **69+** one-of-a-kind pieces | 69 distinct pieces (by title) listed on 3 December or recorded at a campaign check. The "+" is deliberate: pieces sold and removed before 30 October were never recorded |
| **11** countries, Italy no. 1 (7 pieces) | The origin named in each title: Italy 7 (Murano and Italian), Czech Republic 4 (Bohemian and Czech), France 4, Germany 3, Japan 3, England 2, China 1 (Canton), Netherlands 1 (Delft), Portugal 1, Poland 1 (Hefra), Egypt 1. Styles such as chinoiserie, Satsuma or Capodimonte are not counted as origins |
| Top categories: porcelain, vases, statues and figurines | Titles naming the category: porcelain 37, vases 15, statues and figurines 12 (a piece can count in more than one) |
| **19+** pieces found new homes | 13 pieces sold out on the store on 3 December, plus 6 recorded sold out on 27 November and since removed. Also a lower bound, for the same reason. The wall shows all 19, each a distinct piece |
| «جوهرة السنة» (piece of the year): the 24K gold-plated jardinière | The brand's pick: the highest-priced piece listed in 2026 (EGP 44,999.99), still available on 3 December |

**Before posting:**
- **Sales total:** Shopify holds the real number of pieces sold this year. If you want to show it instead of 19+, change `stats.sold` in `src/creatives/year-in-review/year-in-review.json` and re-render (about 3 minutes).
- **Jardinère:** if it sells before the post goes up, it still works as the piece of the year, but don't describe it as available.
