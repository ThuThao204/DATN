function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN2.sectionXuTFileExcel;
  link.linkThMSCh.Click();
  let page = browser.pageQuaNLyThViN3;
  page.Wait();
  let vlabel = link.formTNSCh;
  vlabel.labelTestTCGiNhNDouble.Click();
  vlabel.labelHCU.Click();
  vlabel.labelHINhVN.Click();
  vlabel.selectTrNgThI.ClickItem("Hiển thị");
  vlabel.fileImage.Click();
  let dlgOpen = Aliases.msedge.dlgOpen;
  dlgOpen.DUIViewWndClassName.Explorer_Pane.CtrlNotifySink.ShellView.Items_View.ok_jpg.Click(55, 121);
  dlgOpen.btnOpen.ClickButton();
  let button = vlabel.buttonThMSCh;
  button.ClickButton();
  let textbox = vlabel.textboxTNSCh;
  textbox.SetText("Té");
  textbox.Keys("![Left]");
  textbox.SetText("Té");
  textbox.Keys("![Left]");
  textbox.SetText("Test 1");
  button.ClickButton();
  browser.wndChrome_WidgetWin_1.Click(371, 33);
  vlabel.numberinputNGiSCh.SetText("1");
  button.ClickButton();
  vlabel.numberinputSLNgSCh.SetText("1");
  button.ClickButton();
  vlabel.textareaDescription.Keys("moo![Left][BS] tar![Left][BS]");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
  Aliases.explorer.wndShell_TrayWnd.DesktopWindowXamlSource.Click(756, 35);
}