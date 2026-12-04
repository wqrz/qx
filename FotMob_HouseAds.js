
/**
 * FotMob House Ads Blocker
 * 将 House Ads API 响应替换为空数组
 */

const response = $response;

if (!response || response.statusCode !== 200) {
    $done({});
} else {
    $done({
        body: "[]"
    });
}
