function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyDocGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN4;
  page.sectionQuNLCGi.buttonXA.ClickButton();
  page.Confirm.buttonOk.ClickButton();
  browser.wndChrome_WidgetWin_1.Chrome_RenderWidgetHostHWND.Click(1164, 121);
}