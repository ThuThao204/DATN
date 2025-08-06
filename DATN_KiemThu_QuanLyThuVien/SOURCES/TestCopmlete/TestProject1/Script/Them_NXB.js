function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN;
  section.linkThMNhXuTBN.Click();
  let page = browser.pageQuaNLyThViN2;
  page.Wait();
  let form = section.formTNNhXuTBN;
  let textbox = form.textboxTNNhXuTBN;
  textbox.Click();
  textbox.SetText("Nhà xuất bản 32");
  textbox = form.textboxACh;
  textbox.Click();
  textbox.SetText("123564/1234");
  form.selectTrNgThI.ClickItem("Hiển thị");
  form.buttonThMNhXuTBN.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//Thêm thiếu thông tin xem hệ thống có thông báo hay không.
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
//thêm file thiếu cột tên thuộc tính

//Thêm file trống dữ liệu
function Test3()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN;
  page.sectionQuNLNhXuTBN.labelThMBNgFileExcel.Click();
  browser.dlgOpen.OpenFile("C:\\Users\\ASUS\\Desktop\\dataTest\\nhaxuatban3.xlsx", "Custom files (*.xlsx;*.xls)");
  page.Alert.buttonOk.ClickButton();
}