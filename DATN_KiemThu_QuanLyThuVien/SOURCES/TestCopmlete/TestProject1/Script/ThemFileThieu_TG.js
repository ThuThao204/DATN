function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.sectionQuNLTCGi.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\ASUS\\Desktop\\dataTest\\tacgia2.xlsx", "Custom files (*.xlsx;*.xls)");
  page.frameWebpackDevServerClientOverl.buttonDismiss.ClickButton();
}