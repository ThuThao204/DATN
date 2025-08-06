function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN12.sectionBOCOThNgK;
  section.linkThNgKSChMN.Click();
  browser.pageQuaNLyThViN13.Wait();
  section.selectTThNg.ClickItem("Tháng 1");
  section.selectNThNg.ClickItem("Tháng 12");
  section.selectNM.ClickItem("2025");
  section.buttonThNgK.ClickButton();
}