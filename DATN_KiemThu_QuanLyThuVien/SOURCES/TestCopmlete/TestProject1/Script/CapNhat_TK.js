function Test1()
{
  Browsers.Item(btEdge).Navigate("http://localhost:3000/DangXuat");
  let browser = Aliases.msedge;
  browser.BrowserWindow.Maximize();
  let page = browser.pageQuaNLyThViN16;
  let emailInput = page.emailinput;
  emailInput.Keys("a");
  emailInput.SetText("admin@gmail.com");
  let passwordBox = page.passwordbox;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password1);
  browser.ToUrl("http://localhost:3000/TrangChu");
  browser.pageQuaNLyThViN17.Wait();
  browser.ToUrl("http://localhost:3000/QuanLyHeThong/1");
  browser.pageQuaNLyThViN18.Wait();
  browser.ToUrl("http://localhost:3000/QuanLyHeThong/Sua/ndm5zlh48h7h3fdxs70ow1n5");
  page = browser.pageQuaNLyThViN19;
  page.Wait();
  let section = page.section5;
  let textbox = section.textboxTNTIKhoN;
  textbox.Keys("t");
  textbox.SetText("tk");
  textbox = section.textboxEmail;
  textbox.Keys("t");
  textbox.SetText("taikhoan@gmail.com");
  passwordBox = section.passwordboxMTKhU;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password1);
  passwordBox = section.passwordboxXCNhNMTKhU;
  passwordBox.Keys("1");
  passwordBox.SetText(Project.Variables.Password1);
  section.selectChNVaiTr.ClickItem("Thủ thư");
  browser.ToUrl("http://localhost:3000/QuanLyHeThong/Sua/ndm5zlh48h7h3fdxs70ow1n5?username=tk&email=taikhoan%40gmail.com&password=123456789&confirmPassword=123456789&role=librarian");
}