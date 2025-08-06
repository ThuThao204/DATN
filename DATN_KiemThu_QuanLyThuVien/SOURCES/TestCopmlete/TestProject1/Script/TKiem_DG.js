function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyDocGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textbox = browser.pageQuaNLyThViN4.sectionQuNLCGi.textboxSearchinput;
  textbox.Click();
  textbox.Click();
  textbox.Keys("![Left]![Left]![Left]");
  textbox.SetText("nguyễn văn c");
}