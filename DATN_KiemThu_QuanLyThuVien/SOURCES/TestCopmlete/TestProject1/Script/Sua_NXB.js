function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN;
  section.button6.ClickButton();
  let page = browser.pageQuaNLyThViN23;
  page.Wait();
  let vselect = section.formTNNhXuTBN3;
  vselect.selectTrNgThI.ClickItem("Ẩn");
  vselect.buttonLU.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
////sửa bỏ trống thông tin xem hệ thống có thông báo hay không.