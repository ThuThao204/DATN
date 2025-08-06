function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN;
  link.linkThMNhXuTBN.Click();
  let page = browser.pageQuaNLyThViN2;
  page.Wait();
  let textbox = link.formTNNhXuTBN;
  let textbox2 = textbox.textboxTNNhXuTBN;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("test2");
  textbox2 = textbox.textboxACh;
  textbox2.Click();
  textbox2.SetText("123");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMNhXuTBN.ClickButton();
  page.Alert.buttonOk.ClickButton();
}
//nhấp hai lần thêm tác giả hai lần cùng lúc

function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN;
  let link = page.sectionQuNLNhXuTBN;
  link.linkThMNhXuTBN.Click();
  let page2 = browser.pageQuaNLyThViN2;
  page2.Wait();
  let textbox = link.formTNNhXuTBN;
  let textbox2 = textbox.textboxTNNhXuTBN;
  textbox2.Click();
  textbox2.Keys("![Left]![Left]");
  textbox2.SetText("tesst 1");
  textbox2 = textbox.textboxACh;
  textbox2.Click();
  textbox2.SetText("345");
  textbox.selectTrNgThI.ClickItem("Hiển thị");
  textbox.buttonThMNhXuTBN.DblClick(94, 17);
  page2.Alert.buttonOk.ClickButton();
  browser.wndChrome_WidgetWin_1.Chrome_RenderWidgetHostHWND.Click(1193, 121);
  page.Alert.buttonOk.ClickButton();
}