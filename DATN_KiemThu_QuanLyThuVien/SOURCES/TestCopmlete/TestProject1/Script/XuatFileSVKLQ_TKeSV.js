function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN12.sectionBOCOThNgK;
  section.linkThNgKSinhViN.Click();
  browser.pageQuaNLyThViN14.Wait();
  section.buttonSinhViNKhNgLiNQuan.ClickButton();
}