function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.browser;
  let browserWindow = browser.BrowserWindow;
  browserWindow.Maximize();
  let link = browser.pageQuaNLyThViN2.sectionXuTFileExcel;
  link.linkThMSCh.Click();
  let page = browser.pageQuaNLyThViN3;
  page.Wait();
  let textbox = link.formTNSCh;
  let textbox2 = textbox.textboxTNSCh;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("Test 1");
  textbox.labelCharlesDickens.Click();
  textbox.labelNgNgN.Click();
  textbox.labelHINhVN.Click();
  let numberInput = textbox.numberinputNGiSCh;
  numberInput.Click();
  numberInput.SetText("123");
  numberInput = textbox.numberinputSLNgSCh;
  numberInput.Click();
  numberInput.SetText("345");
  let textarea = textbox.textareaDescription;
  textarea.Click();
  textarea.Keys("hhhh");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.fileImage.Click();
  let dlgOpen = Aliases.msedge.dlgOpen;
  dlgOpen.DUIViewWndClassName.Explorer_Pane.CtrlNotifySink.ShellView.Items_View.ok_jpg.Click(64, 113);
  dlgOpen.btnOpen.ClickButton();
  textbox.buttonThMSCh.DblClick(33, 17);
  page.Alert.buttonOk.ClickButton();
  browserWindow.Chrome_RenderWidgetHostHWND.Click(1172, 102);
}