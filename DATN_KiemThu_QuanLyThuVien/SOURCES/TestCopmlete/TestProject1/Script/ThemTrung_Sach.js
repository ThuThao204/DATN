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
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("Test 1");
  textbox.labelErnestHemingway.Click();
  textbox.labelHCU.Drag(52, 25, 9, 12);
  textbox.labelTML.Click();
  textbox.labelHINhVN.Click();
  let numberInput = textbox.numberinputNGiSCh;
  numberInput.Click();
  numberInput.SetText("1");
  numberInput = textbox.numberinputSLNgSCh;
  numberInput.Click();
  numberInput.SetText("1");
  let textarea = textbox.textareaDescription;
  textarea.Click();
  textarea.Keys("moo![Left][BS] tar![Left][BS]");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.fileImage.Click();
  let dlgOpen = Aliases.msedge.dlgOpen;
  dlgOpen.DUIViewWndClassName.Explorer_Pane.CtrlNotifySink.ShellView.Items_View.ok_jpg.Click(69, 67);
  dlgOpen.btnOpen.ClickButton();
  textbox.buttonThMSCh.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//nhấp hai lần thêm sách hai lần cùng lúc

function Test2()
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
  textbox2.SetText("Test 34");
  textbox.labelPhilipParker.Click();
  textbox.labelHCU.Click();
  textbox.labelCNgAnNhNDN.Click();
  let numberInput = textbox.numberinputNGiSCh;
  numberInput.Click();
  numberInput.SetText("1");
  numberInput = textbox.numberinputSLNgSCh;
  numberInput.Click();
  numberInput.SetText("2");
  let textarea = textbox.textareaDescription;
  textarea.Click();
  textarea.Keys("oki");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.fileImage.Click();
  let dlgOpen = Aliases.msedge.dlgOpen;
  dlgOpen.DUIViewWndClassName.Explorer_Pane.CtrlNotifySink.ShellView.Items_View.ok_jpg.Click(38, 100);
  dlgOpen.btnOpen.Drag(50, 13, 12, 3);
  textbox.buttonThMSCh.DblClick(50, 10);
  page.Alert.buttonOk.ClickButton();
  OCR.Recognize(browserWindow.Chrome_RenderWidgetHostHWND).BlockByText("OK").Click();
}