function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN;
  page.sectionQuNLNhXuTBN.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\ASUS\\Desktop\\dataTest\\nhaxuatban3.xlsx", "Custom files (*.xlsx;*.xls)");
  page.Alert.buttonOk.ClickButton();
}