function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN12.sectionBOCOThNgK.linkThNgKSinhViN.Click();
  let page = browser.pageQuaNLyThViN14;
  page.Wait();
  page.sectionQuayLI.buttonSinhViNCNLiNQuan.ClickButton();
}