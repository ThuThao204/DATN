import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import static com.kms.katalon.core.testobject.ObjectRepository.findWindowsObject
import com.kms.katalon.core.checkpoint.Checkpoint as Checkpoint
import com.kms.katalon.core.cucumber.keyword.CucumberBuiltinKeywords as CucumberKW
import com.kms.katalon.core.mobile.keyword.MobileBuiltInKeywords as Mobile
import com.kms.katalon.core.model.FailureHandling as FailureHandling
import com.kms.katalon.core.testcase.TestCase as TestCase
import com.kms.katalon.core.testdata.TestData as TestData
import com.kms.katalon.core.testng.keyword.TestNGBuiltinKeywords as TestNGKW
import com.kms.katalon.core.testobject.TestObject as TestObject
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.windows.keyword.WindowsBuiltinKeywords as Windows
import internal.GlobalVariable as GlobalVariable
import org.openqa.selenium.Keys as Keys

WebUI.openBrowser('')

WebUI.navigateToUrl('http://localhost:3000/')

WebUI.setText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_email_1_2_3_4_5_6_7_8_9_10_11_12_13_14'), 
    'admin@gmail.com')

WebUI.setEncryptedText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_password_1_2_3_4_5_6_7_8_9'), 
    'RigbBhfdqODKcAsiUrg+1Q==')

WebUI.click(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/button_Login'))

WebUI.click(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/p_Qun l h thng'))

WebUI.click(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/button_Thm ti khon'))

WebUI.setText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_Tn ti khon_username'), 'tài khoản thêm mới')

WebUI.setText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_Email_email'), 'taikhoanmoi@gmail.com')

WebUI.setEncryptedText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_Mt khu_password'), 'RigbBhfdqODKcAsiUrg+1Q==')

WebUI.setEncryptedText(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/input_Xc nhn mt khu_confirmPassword'), 
    'RigbBhfdqODKcAsiUrg+1Q==')

WebUI.selectOptionByValue(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/select_staffadminroot'), 'belyzpgnfvlxan0hry7cgis1', 
    true)

WebUI.selectOptionByValue(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/select_staffadminroot'), 'nqg8flhpg90oyxsurt7ty2uq', 
    true)

WebUI.click(findTestObject('Object Repository/QuanLyHeThong/Page_Quan ly th vin/button_To Ti khon'))

WebUI.closeBrowser()

