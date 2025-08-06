function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN2.sectionXuTFileExcel;
  link.linkThMSCh.Click();
  let page = browser.pageQuaNLyThViN3;
  page.Wait();
  let textbox = link.formTNSCh;
  let textbox2 = textbox.textboxTNSCh;
  textbox2.Click();
  textbox2.SetText("kkk");
  textbox.labelTestTCGiNhNDouble.Click();
  textbox.labelMaVNKhNg.Click();
  textbox.labelNgNgN.Click();
  textbox.labelHINhVN.Click();
  let numberInput = textbox.numberinputNGiSCh;
  numberInput.Click();
  numberInput.SetText("12");
  numberInput = textbox.numberinputSLNgSCh;
  numberInput.Click();
  numberInput.SetText("2");
  let textarea = textbox.textareaDescription;
  textarea.Click();
  textarea.Keys("kkkk");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.fileImage.Click();
  let dlgOpen = Aliases.msedge.dlgOpen;
  dlgOpen.DUIViewWndClassName.Explorer_Pane.CtrlNotifySink.ShellView.Items_View.ok1_jpg.Click(78, 52);
  dlgOpen.btnOpen.ClickButton();
  textbox.buttonThMSCh.DblClick(59, 18);
  let button = page.Alert.buttonOk;
  button.ClickButton();
  button.ClickButton();
}