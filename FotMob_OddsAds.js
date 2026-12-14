
/**
 * @fileoverview FotMob Odds Ads Cleaner
 *
 * 功能：
 * 1. 清除博彩 Affiliate URL
 * 2. 清除 DeepLink 推广 URL
 * 3. 清除 Pixel Tracking URL
 * 4. 清除 promoText 内的推广 URL
 *
 * 保留：
 * - 赔率供应商
 * - 赔率分配比例
 * - 赔率比较
 * - 亚洲赔率
 * - 赔率展示开关
 * - 推广文案
 * - Logo
 * - 其他原始配置
 */

const response = $response;

if (!response || !response.body) {
    $done({});
} else {
    try {
        const data = JSON.parse(response.body);

        function cleanAds(obj, inPromoText = false) {
            if (Array.isArray(obj)) {
                obj.forEach(item => cleanAds(item, inPromoText));
                return;
            }

            if (!obj || typeof obj !== "object") {
                return;
            }

            for (const key of Object.keys(obj)) {

                // 清除 Affiliate、DeepLink 和广告追踪 URL
                if (/^(affiliateLink|deepLink|pixelTracking)/i.test(key)) {
                    if (typeof obj[key] === "string") {
                        obj[key] = "";
                    }
                    continue;
                }

                // 只清除 promoText 中的推广链接
                if (
                    inPromoText &&
                    /^link(?:IOS|Web)?$/i.test(key)
                ) {
                    if (typeof obj[key] === "string") {
                        obj[key] = "";
                    }
                    continue;
                }

                cleanAds(obj[key], key === "promoText");
            }
        }

        cleanAds(data);

        $done({
            body: JSON.stringify(data)
        });

    } catch (e) {
        console.log("[FotMob OddsAds] Error: " + e);
        $done({});
    }
}
