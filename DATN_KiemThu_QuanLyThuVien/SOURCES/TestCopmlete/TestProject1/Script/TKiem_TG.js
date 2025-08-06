function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textbox = browser.pageQuaNLyThViN9.sectionQuNLTCGi.textbox;
  textbox.Click();
  textbox.Keys("![Left]![Left]![Left]![Left]![Left]");
  textbox.SetText("ngô tất tố");
}
//nhập 3-4 ký tự

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textbox = browser.pageQuaNLyThViN9.sectionQuNLTCGi.textbox;
  textbox.Click();
  textbox.Keys("![Left]");
  textbox.SetText("vũ");
}