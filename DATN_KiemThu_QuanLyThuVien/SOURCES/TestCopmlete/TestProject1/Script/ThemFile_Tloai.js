function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN6;
  page.sectionQuNLThLoI.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\Thu Thao\\OneDrive\\Máy tính\\dataTest\\theloai.xlsx", "Custom files (*.xlsx;*.xls)");
  page.Alert.buttonOk.ClickButton();
}
//thêm file thiếu cột tên thuộc tính

//Thêm file trống