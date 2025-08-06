function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN;
  page.sectionQuNLNhXuTBN.button3.ClickButton();
  page.Alert.buttonOk.ClickButton();
}