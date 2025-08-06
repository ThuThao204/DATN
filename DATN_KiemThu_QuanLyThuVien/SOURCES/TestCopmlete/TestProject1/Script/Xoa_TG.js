function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.sectionQuNLTCGi.buttonXA.ClickButton();
  page.Alert.buttonOk.ClickButton();
}