function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/Them");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN3;
  page.Wait();
  let textbox = browser.pageQuaNLyThViN2.sectionXuTFileExcel.formTNSCh;
  let textbox2 = textbox.textboxTNSCh;
  textbox2.Keys("T");
  textbox2.SetText("Test23");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  let dlgOpen = Aliases.msedge.dlgOpen;
  let HWNDView = dlgOpen.DUIViewWndClassName.Explorer_Pane;
  let tvNamespaceTreeControl = HWNDView.CtrlNotifySink2.NamespaceTreeControl.tvNamespaceTreeControl;
  tvNamespaceTreeControl.ClickItem("|Desktop|dataTest");
  tvNamespaceTreeControl.ClickItem("|Desktop|Pictures");
  HWNDView.CtrlNotifySink.ShellView.Items_View.ok_jpg.Click(63, 42);
  dlgOpen.btnOpen.ClickButton();
  browser.ToUrl("http://localhost:3000/QuanLyKhoSach/1");
  page.Alert.buttonOk.ClickButton();
}