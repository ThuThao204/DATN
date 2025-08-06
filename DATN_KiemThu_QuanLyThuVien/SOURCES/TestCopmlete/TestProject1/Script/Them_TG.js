function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN9.sectionQuNLTCGi;
  section.linkThMTCGi.Click();
  let page = browser.pageQuaNLyThViN10;
  page.Wait();
  let form = section.formTNTCGi;
  let textbox = form.textboxTNTCGi;
  textbox.Click();
  textbox.SetText("Tác giả 2");
  let dateInput = form.dateinputNgYSinh;
  dateInput.Click();
  dateInput.Keys("5");
  dateInput.Click();
  dateInput.Keys("6");
  dateInput.Click();
  dateInput.Keys("2001");
  textbox = form.textboxGiITNh;
  textbox.Click();
  textbox.SetText("Female");
  textbox = form.textboxSLCVTCGi;
  textbox.Click();
  textbox.SetText("Sơ lược tác giả 2");
  form.selectTrNgThI.ClickItem("Hiển thị");
  form.buttonThMTCGi.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//Thêm thiếu thông tin xem hệ thống có thông báo hay không.
function Test3()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  let link = page.sectionQuNLTCGi;
  link.linkThMTCGi.Click();
  let page2 = browser.pageQuaNLyThViN10;
  page2.Wait();
  let textbox = link.formTNTCGi;
  let textbox2 = textbox.textboxTNTCGi;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("test hhhhhhh");
  let dateInput = textbox.dateinputNgYSinh;
  dateInput.Click();
  dateInput.Keys("221991[BS]1999");
  textbox2 = textbox.textboxGiITNh;
  textbox2.Click();
  textbox2.Keys("![ReleaseLast]");
  textbox2.SetText("Female");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  let button = textbox.buttonThMTCGi;
  button.ClickButton();
  textbox.textboxSLCVTCGi.SetText("ok");
  button.ClickButton();
  page2.Alert.buttonOk.ClickButton();
  page.textnodeYouNeedToEnableJavascrip.Keys("~[ReleaseLast]");
}