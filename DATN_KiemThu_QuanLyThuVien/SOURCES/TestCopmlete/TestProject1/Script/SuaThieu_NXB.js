function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyNhaXuatBan/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let section = browser.pageQuaNLyThViN.sectionQuNLNhXuTBN;
  section.button5.ClickButton();
  let page = browser.pageQuaNLyThViN24;
  page.Wait();
  let form = section.formTNNhXuTBN4;
  let textbox = form.textboxTNNhXuTBN;
  textbox.Drag(58, 21, -96, -1);
  textbox.SetText("");
  let button = form.buttonLU;
  button.ClickButton();
  textbox.Keys("![Left]![Left]![Left]");
  textbox.SetText("Trẻ test");
  button.ClickButton();
  page.Alert.buttonOk.ClickButton();
}