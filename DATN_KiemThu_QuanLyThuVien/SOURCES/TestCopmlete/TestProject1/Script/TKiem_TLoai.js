function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  section.panel.Click();
  let textbox = section.textbox;
  textbox.SetText("vă");
  textbox.Keys("![Left]");
  textbox.SetText("văn họ");
  textbox.Keys("![Left]");
  textbox.SetText("văn học thiêu");
  textbox.Keys("![Left]");
  textbox.SetText("văn học thiêu");
  textbox.Keys("![Left]");
  textbox.SetText("văn học thiếu nhi");
}
//nhập 3-4 ký tự

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN6.sectionQuNLThLoI.textbox.SetText("ti");
}