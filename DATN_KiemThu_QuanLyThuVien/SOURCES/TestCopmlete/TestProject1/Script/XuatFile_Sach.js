function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN21.sectionXuTFileExcel;
  section.nav1.textnode2.link2.Click();
  browser.pageQuaNLyThViN29.Wait();
  section.buttonXuTFileExcel.ClickButton();
}