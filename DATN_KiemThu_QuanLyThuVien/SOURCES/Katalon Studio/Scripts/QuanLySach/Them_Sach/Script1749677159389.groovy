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

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_email_1_2_3_4_5_6_7_8_9_10_11_12_13_14'), 
    'admin@gmail.com')

WebUI.setEncryptedText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_password_1_2_3_4_5_6_7_8_9'), 
    'RigbBhfdqODKcAsiUrg+1Q==')

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/button_Login'))

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/p_Qun l kho sch'))

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/a_Thm Sch'))

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_Tn sch_bookName'), 'sách thêm mới')

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_Tn tc gi_form-control mb-2'), 'a')

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/label_Ng ngn'))

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/label_Khoa Hc X Hi'))

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_n gi sch_price'), '2000')

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/input_S lng sch_quantity'), '5000')

WebUI.setText(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/textarea_m t sch thm mi_1'), 'mô tả sách thêm mới')

WebUI.selectOptionByValue(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/select_nHin th'), '1', true)

WebUI.click(findTestObject('Object Repository/QuanLySach/Page_Quan ly th vin/button_Thm sch'))

WebUI.closeBrowser()

