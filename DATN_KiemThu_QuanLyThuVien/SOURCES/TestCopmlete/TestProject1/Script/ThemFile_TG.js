function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.sectionQuNLTCGi.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\Thu Thao\\OneDrive\\Máy tính\\dataTest\\tacgia.xlsx", "Custom files (*.xlsx;*.xls)");
  page.Alert.buttonOk.ClickButton();
}
//thêm file thiếu cột tên thuộc tính
function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.sectionQuNLTCGi.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\ASUS\\Desktop\\dataTest\\tacgia2.xlsx", "Custom files (*.xlsx;*.xls)");
  page.frameWebpackDevServerClientOverl.buttonDismiss.ClickButton();
}
//Thêm file trống

function Test3()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN9;
  page.sectionQuNLTCGi.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\ASUS\\Desktop\\dataTest\\tacgia3.xlsx", "Custom files (*.xlsx;*.xls)");
  page.Alert.buttonOk.ClickButton();
}