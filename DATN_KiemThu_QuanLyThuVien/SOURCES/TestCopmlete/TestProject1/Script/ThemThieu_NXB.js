function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN;
  link.linkThMNhXuTBN.Click();
  let page = browser.pageQuaNLyThViN2;
  page.Wait();
  let vselect = link.formTNNhXuTBN;
  vselect.selectTrNgThI.ClickItem("Hiển thị");
  let button = vselect.buttonThMNhXuTBN;
  button.ClickButton();
  let wndChrome_WidgetWin_1 = browser.wndChrome_WidgetWin_1;
  wndChrome_WidgetWin_1.Click(374, 35);
  vselect.textboxTNNhXuTBN.SetText("test2");
  button.ClickButton();
  wndChrome_WidgetWin_1.Click(371, 36);
  vselect.textboxACh.SetText("123");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
}