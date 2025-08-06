function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN21.sectionXuTFileExcel;
  section.select.ClickItem("Tác giả");
  let textbox = section.textbox;
  textbox.Click();
  textbox.SetText("ng");
}
//sẻarch box lớn
function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let nav = browser.pageQuaNLyThViN21.nav0;
  let textbox = nav.textbox2;
  textbox.Click();
  textbox.Keys("![Left]");
  textbox.SetText("cánh");
  nav.button.ClickButton();
}