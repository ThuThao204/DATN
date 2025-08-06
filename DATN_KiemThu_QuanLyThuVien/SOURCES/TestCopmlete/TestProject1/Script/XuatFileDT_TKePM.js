function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/ThongKePhieuMuon");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN15;
  page.Wait();
  let vselect = browser.pageQuaNLyThViN12.sectionBOCOThNgK;
  vselect.selectTThNg2.ClickItem("Tháng 1");
  vselect.selectNThNg2.ClickItem("Tháng 12");
  vselect.selectNM2.ClickItem("2025");
  vselect = page.sectionQuayLI.selectNM2;
  vselect.ClickItem("Đang mượn");
  vselect.ClickItem("Đã trả");
}