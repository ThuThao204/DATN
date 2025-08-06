// dang nhap thanh cong
function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN4;
  page.emailinput.SetText("admin@gmail.com");
  page.passwordbox.SetText(Project.Variables.Password1);
  browser.ToUrl("http://localhost:3000/TrangChu");
}
//email va password trong 
function Test2()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN17.passwordbox.Keys(" ");
}
//email trong password binh thuong
function Test3()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let passwordBox = browser.pageQuaNLyThViN20.passwordbox;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password1);
}
//email co ky tu dac biet
function Test4()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN20;
  let emailInput = page.emailinput;
  emailInput.Keys("a");
  emailInput.SetText("admin%$?@gmail.com");
  page.passwordbox.SetText(Project.Variables.Password1);
}
//password co ky tu dac biet
function Test5()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN20;
  page.emailinput.SetText("admin@gmail.com");
  let passwordBox = page.passwordbox;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password4);
}
//email dung Unicode
function Test6()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN4;
  page.emailinput.SetText("chủ@gmail.com");
  page.passwordbox.SetText(Project.Variables.Password1);
}
//password dung Unicode
function Test7()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN20;
  page.emailinput.SetText("admin@gmail.com");
  let passwordBox = page.passwordbox;
  passwordBox.Keys("m");
  passwordBox.SetText(Project.Variables.Password2);
}
//email co chu hoa
function Test8()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN20;
  let emailInput = page.emailinput;
  emailInput.Keys("a");
  emailInput.SetText("admiN@gmail.com");
  let passwordBox = page.passwordbox;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password1);
}
//password co chu hoa
function Test9()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN20;
  page.emailinput.SetText("admin@gmail.com");
  let passwordBox = page.passwordbox;
  passwordBox.SetText(Project.Variables.Password5);
  passwordBox.Keys("12345Chu");
  passwordBox.SetText(Project.Variables.Password6);
}
//email binh thuong password trong
function Test10()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  browser.pageQuaNLyThViN4.emailinput.SetText("admin@gmail.com");
}
//password co khoang trang

function Test11()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/");
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN4;
  page.emailinput.SetText("admin@gmail.com");
  let passwordBox = page.passwordbox2;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password7);
}