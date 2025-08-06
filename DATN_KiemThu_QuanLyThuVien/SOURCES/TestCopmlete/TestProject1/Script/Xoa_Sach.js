function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let panel = browser.pageQuaNLyThViN21.sectionXuTFileExcel.panel;
  panel.Click();
  panel.Click();
}