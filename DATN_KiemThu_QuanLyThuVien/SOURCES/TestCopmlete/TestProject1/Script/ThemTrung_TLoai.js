function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  link.linkThMThLoI.Click();
  let page = browser.pageQuaNLyThViN7;
  page.Wait();
  let textbox = link.formTNThLoI;
  let textbox2 = textbox.textboxTNThLoI;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("Test hehee");
  textbox2 = textbox.textboxSLCVThLoI;
  textbox2.Click();
  textbox2.SetText("123");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMThLoI.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//nhấp hai lần 

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyTheLoai/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN6.sectionQuNLThLoI;
  link.linkThMThLoI.Click();
  let page = browser.pageQuaNLyThViN7;
  page.Wait();
  let textbox = link.formTNThLoI;
  let textbox2 = textbox.textboxTNThLoI;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("Test 56");
  textbox2 = textbox.textboxSLCVThLoI;
  textbox2.Click();
  textbox2.SetText("okeeeee");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMThLoI.DblClick(26, 15);
  page.Alert.buttonOk.ClickButton();
  OCR.Recognize(browser.wndChrome_WidgetWin_1.Chrome_RenderWidgetHostHWND).BlockByText("OK", spNearestToCenter).Click();
}