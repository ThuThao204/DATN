function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyKhoSach/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let textNode = browser.pageQuaNLyThViN21.sectionXuTFileExcel;
  textNode.linkRzz6pldiyhk5y2ekeb9iv1c4.textnode.Click();
  let page = browser.pageQuaNLyThViN28;
  page.Wait();
  let form = textNode.formTNSCh2;
  form.labelYooEunJung.Click();
  let numberInput = form.numberinputSLNgSCh;
  numberInput.Click();
  numberInput.SetText("");
  form.selectTrNgThI.ClickItem("Hiển thị");
  form.buttonLUChNhSA.ClickButton();
  page.Alert.buttonOk.ClickButton();
}