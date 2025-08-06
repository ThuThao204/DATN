function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN9.sectionQuNLTCGi;
  link.linkThMTCGi.Click();
  let page = browser.pageQuaNLyThViN10;
  page.Wait();
  let textbox = link.formTNTCGi;
  let textbox2 = textbox.textboxTNTCGi;
  textbox2.Click();
  textbox2.Keys("![Left]");
  textbox2.SetText("Ca Tây");
  let dateInput = textbox.dateinputNgYSinh;
  dateInput.Click();
  dateInput.Keys("123[Right]1999");
  textbox2 = textbox.textboxGiITNh;
  textbox2.Click();
  textbox2.SetText("Male");
  textbox2 = textbox.textboxSLCVTCGi;
  textbox2.Click();
  textbox2.SetText("hhhh");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMTCGi.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//nhấp hai lần thêm tác giả hai lần cùng lúc

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTacGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN9.sectionQuNLTCGi;
  link.linkThMTCGi.Click();
  let page = browser.pageQuaNLyThViN10;
  page.Wait();
  let textbox = link.formTNTCGi;
  let textbox2 = textbox.textboxTNTCGi;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("test 56");
  let dateInput = textbox.dateinputNgYSinh;
  dateInput.Click();
  dateInput.Keys("12231999");
  textbox2 = textbox.textboxGiITNh;
  textbox2.Click();
  textbox2.SetText("Male");
  textbox2 = textbox.textboxSLCVTCGi;
  textbox2.Click();
  textbox2.SetText("oki");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMTCGi.DblClick(46, 24);
  page.Alert.buttonOk.ClickButton();
  OCR.Recognize(browser.wndChrome_WidgetWin_1.Chrome_RenderWidgetHostHWND).BlockByText("OK", spNearestToCenter).Click();
}