function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyDocGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN4.sectionQuNLCGi.linkSA2.textnode3.Click();
  let page = browser.pageQuaNLyThViN27;
  page.Wait();
  let form = page.sectionSACGi.formTNCGi;
  form.selectGiITNh.ClickItem("Nữ");
  let textbox = form.textboxTNCGi;
  textbox.Click();
  textbox.SetText("Nguyễn Văn B hhh");
  form.buttonSACGi.ClickButton();
  page.Alert.buttonOk.ClickButton();
}