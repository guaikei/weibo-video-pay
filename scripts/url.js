const LEADING_PUNCT = /^[<("'`「『“”‘’【《〈［〔\[]+/;
const INLINE_CUT = /[「」『』“”‘’《》〈〉]/;
const TRAILING_PUNCT =
  /[\/#.,;:!?"'，。！？；：、）】》「」『』“”‘’《》〈〉［］〔〕〖〗…—～·]+$/;

const URL_STOP_CLASS =
  '\\s"\'<>`' +
  "\\u4e00-\\u9fff" +
  "，。！？、；：（）【】" +
  "「」『』“”‘’《》〈〉" +
  "［］〔〕〖〗…—～·";

const WEIBO_URL_RE = new RegExp(
  `(?:https?:\\/\\/)?(?:(?:www\\.|m\\.)?weibo\\.(?:com|cn)\\/)[^${URL_STOP_CLASS}]+`,
  "i",
);

const WEIBO_MESSAGE =
  "请提供微博链接（含 weibo.com/ 或 weibo.cn/），例如 weibo.com/detail/…、weibo.com/<uid>/<mid>、m.weibo.cn/detail/…";

function extractWeiboUrl(raw) {
  if (typeof raw !== "string") return null;
  const m = raw.match(WEIBO_URL_RE);
  if (!m) return null;
  let url = m[0].replace(TRAILING_PUNCT, "");
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  return url;
}

function scrubUrlDecorators(url) {
  let text = String(url).trim().replace(LEADING_PUNCT, "");
  const cut = text.search(INLINE_CUT);
  if (cut >= 0) text = text.slice(0, cut);
  return text.replace(TRAILING_PUNCT, "").trim();
}

function normalizeUrl(url) {
  if (typeof url !== "string") return "";
  const extracted = extractWeiboUrl(url);
  url = extracted || scrubUrlDecorators(url);
  if (url === "") return "";
  url = url.replace(/^https?:\/\//i, "https://");
  url = url.replace(/^https:\/\/([^/?#]+)/i, (_, host) => "https://" + host.toLowerCase());
  if (!url.startsWith("https://") || url.includes(" ")) return "";
  return url;
}

/** 微博评论链接：保留 query（与 TOKEN 版 / 后端 skillpay 一致），只校验主机路径。 */
function parseWeiboUrl(raw) {
  const url = normalizeUrl(raw);
  if (!url) return "";
  if ([...url].length > 255) return "";
  const lower = url.toLowerCase();
  if (!lower.includes("weibo.com/") && !lower.includes("weibo.cn/")) return "";
  return url;
}

module.exports = {
  extractWeiboUrl,
  normalizeUrl,
  parseWeiboUrl,
  WEIBO_MESSAGE,
};
