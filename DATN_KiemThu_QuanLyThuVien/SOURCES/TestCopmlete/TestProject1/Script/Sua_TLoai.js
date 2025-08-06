function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  section.linkSA.textnode.Click();
  let page = browser.pageQuaNLyThViN8;
  page.Wait();
  let form = section.formTNThLoI2;
  let textbox = form.textboxSLCVThLoI;
  textbox.Click();
  textbox.SetText("Test tloai 1 sửa lai");
  form.selectTrNgThI.ClickItem("Ẩn");
  form.buttonLU.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
////sửa bỏ trống thông tin xem hệ thống có thông báo hay không.

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  section.linkSA2.Click();
  let page = browser.pageQuaNLyThViN31;
  page.Wait();
  let form = section.formTNThLoI3;
  let textbox = form.textboxSLCVThLoI;
  textbox.Drag(197, 28, -307, -5);
  textbox.SetText("");
  let button = form.buttonLU;
  button.ClickButton();
  textbox.Click();
  textbox.Keys("![Left]![Left]");
  textbox.SetText("Sửa");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
}