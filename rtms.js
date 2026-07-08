const EP = {
  apt_trade: "https://apis.data.go.kr/1613000/RTMSDataSvcAptTrade/getRTMSDataSvcAptTrade",
  apt_rent: "https://apis.data.go.kr/1613000/RTMSDataSvcAptRent/getRTMSDataSvcAptRent",
  offi_trade: "https://apis.data.go.kr/1613000/RTMSDataSvcOffiTrade/getRTMSDataSvcOffiTrade",
  offi_rent: "https://apis.data.go.kr/1613000/RTMSDataSvcOffiRent/getRTMSDataSvcOffiRent"
};
module.exports = async (req, res) => {
  const { lawd, ymd, kind } = req.query;
  if (!/^\d{5}$/.test(lawd || "") || !/^20\d{4}$/.test(ymd || ""))
    return res.status(400).json({ error: "bad params" });
  const url = (EP[kind] || EP.apt_trade)
    + "?serviceKey=" + encodeURIComponent(process.env.MOLIT_API_KEY)
    + "&LAWD_CD=" + lawd + "&DEAL_YMD=" + ymd + "&numOfRows=400&pageNo=1";
  try {
    const r = await fetch(url);
    const xml = await r.text();
    res.setHeader("Content-Type", "text/xml; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=3600");
    return res.status(r.status).send(xml);
  } catch (e) {
    return res.status(502).json({ error: String(e).slice(0, 200) });
  }
};
