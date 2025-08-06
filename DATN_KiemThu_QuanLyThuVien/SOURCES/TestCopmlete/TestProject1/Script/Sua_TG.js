function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.linkSA.Click();
  let page2 = browser.pageQuaNLyThViN11;
  page2.Wait();
  let form = page.sectionQuNLTCGi.formTNTCGi2;
  let textbox = form.textboxTNTCGi;
  textbox.Click();
  textbox.SetText("Tác giả 2 sửa");
  textbox = form.textboxGiITNh;
  textbox.Click();
  textbox.SetText("Female");
  textbox = form.textboxSLCVTCGi;
  textbox.Click();
  textbox.SetText("Sơ lược tác giả 34 sửa");
  form.selectTrNgThI.ClickItem("Ẩn");
  form.buttonLU.ClickButton();
  page2.Alert.buttonOk.ClickButton();
}
////sửa bỏ trống thông tin xem hệ thống có thông báo hay không.

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN9.sectionQuNLTCGi;
  section.linkSA2.textnode2.Click();
  let page = browser.pageQuaNLyThViN30;
  page.Wait();
  let form = section.formTNTCGi3;
  let textbox = form.textboxSLCVTCGi;
  textbox.Drag(74, 26, -92, -1);
  textbox.SetText("");
  let button = form.buttonLU;
  button.ClickButton();
  textbox.SetText("oki");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
}