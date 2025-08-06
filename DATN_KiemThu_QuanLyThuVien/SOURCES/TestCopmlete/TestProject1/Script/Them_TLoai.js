function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  section.linkThMThLoI.Click();
  let page = browser.pageQuaNLyThViN7;
  page.Wait();
  let form = section.formTNThLoI;
  let textbox = form.textboxTNThLoI;
  textbox.Click();
  textbox.SetText("Thể loại 2");
  textbox = form.textboxSLCVThLoI;
  textbox.Click();
  textbox.SetText("Test tloai 2");
  form.selectTrNgThI.ClickItem("Hiển thị");
  form.buttonThMThLoI.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//Thêm thiếu thông tin xem hệ thống có thông báo hay không.

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  link.linkThMThLoI.Click();
  let page = browser.pageQuaNLyThViN7;
  page.Wait();
  let vselect = link.formTNThLoI;
  vselect.selectTrNgThI.ClickItem("Hiển thị");
  let button = vselect.buttonThMThLoI;
  button.ClickButton();
  let textbox = vselect.textboxTNThLoI;
  textbox.SetText("té");
  textbox.Keys("![Left]");
  textbox.SetText("tes");
  textbox.Keys("![Left]");
  textbox.SetText("test hehee");
  button.ClickButton();
  textbox = vselect.textboxSLCVThLoI;
  textbox.Click();
  textbox.SetText("oki");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
}