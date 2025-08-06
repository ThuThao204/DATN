function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/BaoCaoThongKe/ThongKePhieuMuon");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN15;
  page.Wait();
  browser.wndChrome_WidgetWin_1.Chrome_RenderWidgetHostHWND.Drag(199, 46, 10, -6);
  let vselect = browser.pageQuaNLyThViN12.sectionBOCOThNgK;
  vselect.selectNThNg2.ClickItem("Tháng 12");
  vselect.selectNM2.ClickItem("2025");
  page.sectionQuayLI.selectNM2.ClickItem("Quá hạn");
}