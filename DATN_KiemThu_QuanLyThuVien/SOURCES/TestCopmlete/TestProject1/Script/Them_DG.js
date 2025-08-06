function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/QuanLyDocGia/1");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let link = browser.pageQuaNLyThViN4.sectionQuNLCGi;
  link.linkThMCGi.Click();
  let page = browser.pageQuaNLyThViN5;
  page.Wait();
  let textbox = link.formTNCGi;
  let textbox2 = textbox.textboxTNCGi;
  textbox2.Click();
  textbox2.SetText("đọc giả test");
  textbox2 = textbox.textboxMSinhViN;
  textbox2.Click();
  textbox2.SetText("2122110976");
  textbox.selectGiITNh.ClickItem("Nữ");
  let dateInput = textbox.dateinputNgYSinh;
  dateInput.Click();
  dateInput.Keys("21");
  dateInput.Click();
  dateInput.Keys("2004");
  textbox2 = textbox.textboxACh;
  textbox2.Click();
  textbox2.SetText("123/345");
  let phoneInput = textbox.phoneinputSINThoI;
  phoneInput.Click();
  phoneInput.SetText("0987896567");
  let emailInput = textbox.emailinputEmail;
  emailInput.Click();
  emailInput.SetText("docgia@gmail.com");
  textbox.buttonTOCGiMI.ClickButton();
  page.Alert.buttonOk.ClickButton();
}