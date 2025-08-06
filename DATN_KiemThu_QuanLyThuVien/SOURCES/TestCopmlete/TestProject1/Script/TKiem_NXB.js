function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textbox = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN.textbox;
  textbox.Click();
  textbox.Keys("![Left]");
  textbox.SetText("trẻ");
}
//nhập 3-4 ký tự
function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textbox = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN.textbox;
  textbox.Click();
  textbox.SetText("th");
}