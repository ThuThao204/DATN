function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN12.sectionBOCOThNgK;
  link.linkThNgKSChMN.Click();
  let page = browser.pageQuaNLyThViN13;
  page.Wait();
  link.selectTThNg.ClickItem("Tháng 1");
  link.selectNThNg.ClickItem("Tháng 12");
  link.selectNM.ClickItem("2025");
  link.buttonThNgK.ClickButton();
  page.sectionQuayLI.buttonXuTFileExcel.ClickButton();
}