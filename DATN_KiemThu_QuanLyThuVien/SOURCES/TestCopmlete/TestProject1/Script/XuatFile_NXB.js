function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN.sectionQuNLNhXuTBN.buttonXuTFileExcel.ClickButton();
}