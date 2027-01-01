# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: leads\createLead.spec.js >> create lead
- Location: tests\leads\createLead.spec.js:6:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[id="dtlview_First Nam"]')
Expected: "Bharathi"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('[id="dtlview_First Nam"]') with timeout 5000ms
  - waiting for locator('[id="dtlview_First Nam"]')

```

```yaml
- table:
  - rowgroup:
    - row "vtiger-crm-logo.gif Search... Find ACOE Fireflink":
      - cell "vtiger-crm-logo.gif":
        - img "vtiger-crm-logo.gif"
      - cell "Search... Find":
        - table:
          - rowgroup:
            - row "Search... Find":
              - cell "Search...":
                - textbox: Search...
              - cell:
                - link:
                  - /url: javascript:void(0);
                  - img
              - cell "Find":
                - button "Find"
      - cell "ACOE Fireflink":
        - table:
          - rowgroup:
            - row "ACOE Fireflink":
              - cell "ACOE Fireflink"
              - cell:
                - img
              - cell:
                - img
              - cell:
                - img
- table:
  - rowgroup:
    - row "Calendar Organizations Contacts Opportunities Products Documents Email Trouble Tickets Dashboard Leads More Quick Create...":
      - cell:
        - link:
          - /url: index.php?module=Home&action=index&parenttab=My Home Page
          - img
      - cell "Calendar Organizations Contacts Opportunities Products Documents Email Trouble Tickets Dashboard Leads More Quick Create...":
        - table:
          - rowgroup:
            - row "Calendar Organizations Contacts Opportunities Products Documents Email Trouble Tickets Dashboard Leads More Quick Create...":
              - cell:
                - img
              - cell "Calendar":
                - link "Calendar":
                  - /url: index.php?module=Calendar&action=index
              - cell:
                - img
              - cell "Organizations":
                - link "Organizations":
                  - /url: index.php?module=Accounts&action=index
              - cell:
                - img
              - cell "Contacts":
                - link "Contacts":
                  - /url: index.php?module=Contacts&action=index
              - cell:
                - img
              - cell "Opportunities":
                - link "Opportunities":
                  - /url: index.php?module=Potentials&action=index
              - cell:
                - img
              - cell "Products":
                - link "Products":
                  - /url: index.php?module=Products&action=index
              - cell:
                - img
              - cell "Documents":
                - link "Documents":
                  - /url: index.php?module=Documents&action=index
              - cell:
                - img
              - cell "Email":
                - link "Email":
                  - /url: index.php?module=Emails&action=index
              - cell:
                - img
              - cell "Trouble Tickets":
                - link "Trouble Tickets":
                  - /url: index.php?module=HelpDesk&action=index
              - cell:
                - img
              - cell "Dashboard":
                - link "Dashboard":
                  - /url: index.php?module=Dashboard&action=index
              - cell:
                - img
              - cell "Leads":
                - link "Leads":
                  - /url: index.php?module=Leads&action=index
              - cell:
                - img
              - cell "More":
                - link "More":
                  - /url: javascript:;
                  - text: More
                  - img
              - cell:
                - img
              - cell "Quick Create...":
                - combobox:
                  - option "Quick Create..." [selected]
                  - option "New Organization"
                  - option "New Asset"
                  - option "New To Do"
                  - option "New Campaign"
                  - option "New Comment"
                  - option "New Contact"
                  - option "New Document"
                  - option "New Event"
                  - option "New Ticket"
                  - option "New Lead"
                  - option "New Opportunity"
                  - option "New PriceBook"
                  - option "New Product"
                  - option "New Project"
                  - option "New Project Milestone"
                  - option "New Project Task"
                  - option "New Service Contract"
                  - option "New Service"
                  - option "New Vendor"
      - cell
- table:
  - rowgroup:
    - row:
      - cell:
        - table:
          - rowgroup:
            - row:
              - cell
            - row "Leads Create Lead... Open Calendar... Show World Clock... Open Calculator... Chat... Last Viewed Import Leads Export Leads Leads Settings":
              - cell "Leads":
                - link "Leads":
                  - /url: index.php?action=ListView&module=Leads&parenttab=Marketing
              - cell "Create Lead... Open Calendar... Show World Clock... Open Calculator... Chat... Last Viewed Import Leads Export Leads Leads Settings":
                - table:
                  - rowgroup:
                    - row "Create Lead... Open Calendar... Show World Clock... Open Calculator... Chat... Last Viewed Import Leads Export Leads Leads Settings":
                      - cell
                      - cell "Create Lead...":
                        - table:
                          - rowgroup:
                            - row "Create Lead...":
                              - cell "Create Lead...":
                                - table:
                                  - rowgroup:
                                    - row "Create Lead...":
                                      - cell "Create Lead...":
                                        - link "Create Lead...":
                                          - /url: index.php?module=Leads&action=EditView&return_action=DetailView&parenttab=Marketing
                                          - img "Create Lead..."
                                      - cell:
                                        - img
                      - cell
                      - cell "Open Calendar... Show World Clock... Open Calculator... Chat... Last Viewed":
                        - table:
                          - rowgroup:
                            - row "Open Calendar... Show World Clock... Open Calculator... Chat... Last Viewed":
                              - cell "Open Calendar...":
                                - link "Open Calendar...":
                                  - /url: javascript:;
                                  - img "Open Calendar..."
                              - cell "Show World Clock...":
                                - link "Show World Clock...":
                                  - /url: javascript:;
                                  - img "Show World Clock..."
                              - cell "Open Calculator...":
                                - link "Open Calculator...":
                                  - /url: "#"
                                  - img "Open Calculator..."
                              - cell "Chat...":
                                - link "Chat...":
                                  - /url: javascript:;
                                  - img "Chat..."
                              - cell "Last Viewed":
                                - img "Last Viewed"
                      - cell
                      - cell "Import Leads Export Leads":
                        - table:
                          - rowgroup:
                            - row "Import Leads Export Leads":
                              - cell "Import Leads":
                                - link "Import Leads":
                                  - /url: index.php?module=Leads&action=Import&step=1&return_module=Leads&return_action=index&parenttab=Marketing
                                  - img "Import Leads"
                              - cell "Export Leads":
                                - link "Export Leads":
                                  - /url: javascript:void(0)
                                  - img "Export Leads"
                              - cell:
                                - img
                      - cell
                      - cell "Leads Settings":
                        - table:
                          - rowgroup:
                            - row "Leads Settings":
                              - cell "Leads Settings":
                                - link "Leads Settings":
                                  - /url: index.php?module=Settings&action=ModuleManager&module_settings=true&formodule=Leads&parenttab=Settings
                                  - img "Leads Settings"
        - table:
          - rowgroup:
            - 'row "[ LEA7030 ] Mukthapuram Bharathi - Lead Information Updated today (30 Dec 2026) By ACOE Fireflink Lead Information More Information Edit Duplicate Delete Previous Next Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates Lead Information More Information Edit Duplicate Delete Previous Next"':
              - cell:
                - img
              - 'cell "[ LEA7030 ] Mukthapuram Bharathi - Lead Information Updated today (30 Dec 2026) By ACOE Fireflink Lead Information More Information Edit Duplicate Delete Previous Next Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates Lead Information More Information Edit Duplicate Delete Previous Next"':
                - table:
                  - rowgroup:
                    - row "[ LEA7030 ] Mukthapuram Bharathi - Lead Information Updated today (30 Dec 2026) By ACOE Fireflink":
                      - cell "[ LEA7030 ] Mukthapuram Bharathi - Lead Information Updated today (30 Dec 2026) By ACOE Fireflink"
                - table:
                  - rowgroup:
                    - row "Lead Information More Information Edit Duplicate Delete Previous Next":
                      - cell "Lead Information More Information Edit Duplicate Delete Previous Next":
                        - table:
                          - rowgroup:
                            - row "Lead Information More Information Edit Duplicate Delete Previous Next":
                              - cell
                              - cell "Lead Information"
                              - cell
                              - cell "More Information":
                                - link "More Information":
                                  - /url: index.php?action=CallRelatedList&module=Leads&record=152016&parenttab=Marketing
                              - cell "Edit Duplicate Delete Previous Next":
                                - button "Edit"
                                - button "Duplicate"
                                - button "Delete"
                                - img "Previous"
                                - img "Next"
                    - 'row "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates"':
                      - 'cell "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates"':
                        - table:
                          - rowgroup:
                            - 'row "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates"':
                              - 'cell "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear"':
                                - table:
                                  - rowgroup:
                                    - 'row "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear"':
                                      - 'cell "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25 Locate Map Hide Address Information PO Box Postal Code City Country State Street Description Hide Comments Information Show : All Add Comment Save or Clear"':
                                        - table:
                                          - rowgroup:
                                            - row "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25":
                                              - cell "Hide Lead Information First Name Ms. Bharathi Lead No LEA7030 Last Name Mukthapuram Phone Company Pentagon Space Mobile Title Fax Lead Source --None-- Email Industry --None-- Website Annual Revenue ($) 0 Lead Status --None-- No Of Employees Rating --None-- Secondary Email Assigned To ACOE Fireflink Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25":
                                                - table:
                                                  - rowgroup:
                                                    - row:
                                                      - cell
                                                      - cell
                                                      - cell
                                                      - cell
                                                    - row "Hide Lead Information":
                                                      - cell "Hide Lead Information":
                                                        - link "Hide":
                                                          - /url: javascript:showHideStatus('tblLeadInformation','aidLeadInformation','themes/softed/images/');
                                                          - img "Hide"
                                                        - text: Lead Information
                                                - table:
                                                  - rowgroup:
                                                    - row "First Name Ms. Bharathi Lead No LEA7030":
                                                      - cell "First Name"
                                                      - cell "Ms. Bharathi"
                                                      - cell "Lead No"
                                                      - cell "LEA7030"
                                                    - row "Last Name Mukthapuram Phone":
                                                      - cell "Last Name"
                                                      - cell "Mukthapuram"
                                                      - cell "Phone"
                                                      - cell
                                                    - row "Company Pentagon Space Mobile":
                                                      - cell "Company"
                                                      - cell "Pentagon Space"
                                                      - cell "Mobile"
                                                      - cell
                                                    - row "Title Fax":
                                                      - cell "Title"
                                                      - cell
                                                      - cell "Fax"
                                                      - cell
                                                    - row "Lead Source --None-- Email":
                                                      - cell "Lead Source"
                                                      - cell "--None--"
                                                      - cell "Email"
                                                      - cell:
                                                        - link:
                                                          - /url: javascript:InternalMailer(152016,46,'email','Leads','record_id');
                                                    - row "Industry --None-- Website":
                                                      - cell "Industry"
                                                      - cell "--None--"
                                                      - cell "Website"
                                                      - cell:
                                                        - link:
                                                          - /url: ""
                                                    - row "Annual Revenue ($) 0 Lead Status --None--":
                                                      - cell "Annual Revenue ($)"
                                                      - cell "0"
                                                      - cell "Lead Status"
                                                      - cell "--None--"
                                                    - row "No Of Employees Rating --None--":
                                                      - cell "No Of Employees"
                                                      - cell
                                                      - cell "Rating"
                                                      - cell "--None--"
                                                    - row "Secondary Email Assigned To ACOE Fireflink":
                                                      - cell "Secondary Email"
                                                      - cell:
                                                        - link:
                                                          - /url: javascript:InternalMailer(152016,55,'secondaryemail','Leads','record_id');
                                                      - cell "Assigned To"
                                                      - cell "ACOE Fireflink":
                                                        - link "ACOE Fireflink":
                                                          - /url: index.php?module=Users&action=DetailView&record=1
                                                    - row "Modified Time 2026-12-30 03:53:25 Created Time 2026-12-30 03:53:25":
                                                      - cell "Modified Time"
                                                      - cell "2026-12-30 03:53:25"
                                                      - cell "Created Time"
                                                      - cell "2026-12-30 03:53:25"
                                            - row "Locate Map Hide Address Information PO Box Postal Code City Country State Street Description":
                                              - cell "Locate Map Hide Address Information PO Box Postal Code City Country State Street Description":
                                                - table:
                                                  - rowgroup:
                                                    - row "Locate Map":
                                                      - cell
                                                      - cell
                                                      - cell
                                                      - cell "Locate Map":
                                                        - button "Locate Map"
                                                    - row "Hide Address Information":
                                                      - cell "Hide Address Information":
                                                        - link "Hide":
                                                          - /url: javascript:showHideStatus('tblAddressInformation','aidAddressInformation','themes/softed/images/');
                                                          - img "Hide"
                                                        - text: Address Information
                                                - table:
                                                  - rowgroup:
                                                    - row "PO Box Postal Code":
                                                      - cell "PO Box"
                                                      - cell
                                                      - cell "Postal Code"
                                                      - cell
                                                    - row "City Country":
                                                      - cell "City"
                                                      - cell
                                                      - cell "Country"
                                                      - cell
                                                    - row "State Street":
                                                      - cell "State"
                                                      - cell
                                                      - cell "Street"
                                                      - cell
                                                    - row "Description":
                                                      - cell "Description"
                                                      - cell
                                            - 'row "Hide Comments Information Show : All Add Comment Save or Clear"':
                                              - 'cell "Hide Comments Information Show : All Add Comment Save or Clear"':
                                                - table:
                                                  - rowgroup:
                                                    - 'row "Hide Comments Information Show : All"':
                                                      - 'cell "Hide Comments Information Show : All"':
                                                        - link "Hide":
                                                          - /url: javascript:showHideStatus('tblModCommentsDetailViewBlockCommentWidget','aidModCommentsDetailViewBlockCommentWidget','$IMAGE_PATH');
                                                          - img "Hide"
                                                        - text: "Comments Information Show :"
                                                        - combobox:
                                                          - option "All" [selected]
                                                          - option "Last 5"
                                                          - option "Mine"
                                                - table:
                                                  - rowgroup:
                                                    - row:
                                                      - cell
                                                    - row "Add Comment Save or Clear":
                                                      - cell "Add Comment"
                                                      - cell "Save or Clear":
                                                        - textbox
                                                        - button "Save"
                                                        - text: or
                                                        - link "Clear":
                                                          - /url: javascript:;
                                            - row
                              - 'cell "Actions Send Mail Add Event Add To Do Convert Lead Add Note Send SMS Select template to Mail Merge: Create Mail Merge templates"':
                                - table:
                                  - rowgroup:
                                    - row "Actions":
                                      - cell "Actions"
                                    - row "Send Mail":
                                      - cell "Send Mail":
                                        - link:
                                          - /url: javascript:void(0);
                                          - img
                                        - link "Send Mail":
                                          - /url: javascript:void(0);
                                    - row "Add Event":
                                      - cell "Add Event":
                                        - link:
                                          - /url: index.php?module=Calendar&action=EditView&return_module=Leads&return_action=DetailView&activity_mode=Events&return_id=152016&parent_id=152016&parenttab=Marketing
                                          - img
                                        - link "Add Event":
                                          - /url: index.php?module=Calendar&action=EditView&return_module=Leads&return_action=DetailView&activity_mode=Events&return_id=152016&parent_id=152016&parenttab=Marketing
                                    - row "Add To Do":
                                      - cell "Add To Do":
                                        - link:
                                          - /url: index.php?module=Calendar&action=EditView&return_module=Leads&return_action=DetailView&activity_mode=Task&return_id=152016&parent_id=152016&parenttab=Marketing
                                          - img
                                        - link "Add To Do":
                                          - /url: index.php?module=Calendar&action=EditView&return_module=Leads&return_action=DetailView&activity_mode=Task&return_id=152016&parent_id=152016&parenttab=Marketing
                                    - row "Convert Lead":
                                      - cell "Convert Lead":
                                        - link:
                                          - /url: javascript:void(0);
                                          - img
                                        - link "Convert Lead":
                                          - /url: javascript:void(0);
                                - table:
                                  - rowgroup:
                                    - row "Add Note":
                                      - cell "Add Note":
                                        - link:
                                          - /url: index.php?module=Documents&action=EditView&return_module=Leads&return_action=DetailView&return_id=152016&parent_id=152016
                                          - img
                                        - link "Add Note":
                                          - /url: index.php?module=Documents&action=EditView&return_module=Leads&return_action=DetailView&return_id=152016&parent_id=152016
                                    - row "Send SMS":
                                      - cell "Send SMS":
                                        - link "Send SMS":
                                          - /url: javascript:SMSNotifierCommon.displaySelectWizard_DetailView('Leads', '152016');
                                - table:
                                  - rowgroup:
                                    - row "Select template to Mail Merge:":
                                      - cell "Select template to Mail Merge:"
                                    - row "Create Mail Merge templates":
                                      - cell "Create Mail Merge templates":
                                        - link "Create Mail Merge templates":
                                          - /url: index.php?module=Settings&action=upload&tempModule=Leads&parenttab=Settings
                    - row "Lead Information More Information Edit Duplicate Delete Previous Next":
                      - cell "Lead Information More Information Edit Duplicate Delete Previous Next":
                        - table:
                          - rowgroup:
                            - row "Lead Information More Information Edit Duplicate Delete Previous Next":
                              - cell
                              - cell "Lead Information"
                              - cell
                              - cell "More Information":
                                - link "More Information":
                                  - /url: index.php?action=CallRelatedList&module=Leads&record=152016&parenttab=Marketing
                              - cell "Edit Duplicate Delete Previous Next":
                                - button "Edit"
                                - button "Duplicate"
                                - button "Delete"
                                - img "Previous"
                                - img "Next"
              - cell:
                - img
        - table:
          - rowgroup:
            - row "Powered by vtiger CRM 5.4.0 © 2004-2026 vtiger.com | Read License | Privacy Policy":
              - cell "Powered by vtiger CRM 5.4.0"
              - cell "© 2004-2026 vtiger.com | Read License | Privacy Policy":
                - text: © 2004-2026
                - link "vtiger.com":
                  - /url: http://www.vtiger.com
                - text: "|"
                - link "Read License":
                  - /url: javascript:mypopup()
                - text: "|"
                - link "Privacy Policy":
                  - /url: http://www.vtiger.com/products/crm/privacy_policy.html
    - row:
      - cell
```

# Test source

```ts
  1  | import { test,expect} from "@playwright/test";
  2  | import CommonData from "../../Data/commonData.json";
  3  | import XLSX from "xlsx"
  4  | import path from "node:path"
  5  | let file_path= path.join(__dirname,"../../Data/TestData.xlsx")
  6  | test("create lead", async ({ page }) => {
  7  |    //! reading Excel file
  8  |     let workbook=  XLSX.readFile(file_path)
  9  |     console.log(workbook.SheetNames)
  10 |     // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
  11 |     let sheet= workbook.Sheets[workbook.SheetNames[2]] //! by using index
  12 |     let Data= XLSX.utils.sheet_to_json(sheet,{header:1})
  13 |     console.log(Data)
  14 |     for(let data of Data){
  15 |   // login into application
  16 |   await page.goto(CommonData.url);
  17 |   await page.locator('[name="user_name"]').fill(CommonData.username);
  18 |   await page.locator('[name="user_password"]').fill(CommonData.password);
  19 |   await page.locator("#submitButton").click();
  20 |   // ->click on Leads link
  21 |   await page.locator("//a[text()='Leads']").click();
  22 |   //->click on create lead lookup image
  23 |   await page.getByAltText("Create Lead...").click();
  24 |   //->Enter FirstName,LastName and companyName
  25 |   let First_name =data[0]
  26 |   let Last_name = data[1]
  27 |   let companyName = data[2];
  28 |   await page.locator('[name="salutationtype"]').selectOption("Ms.");
  29 |   await page.locator('[name="firstname"]').fill(First_name);
  30 |   await page.locator('[name="lastname"]').fill(Last_name);
  31 |   await page.locator('[name="company"]').fill(companyName);
  32 |   // ->click on save Btn
  33 |   await page.locator('(//input[@value="  Save  "])[2]').click();
  34 |   //->verify whether the Lead is created with LastName and CompanyName in Lead Information page
> 35 |   await expect(page.locator('[id="dtlview_First Nam"]')).toHaveText(First_name)
     |                                                          ^ Error: expect(locator).toHaveText(expected) failed
  36 |   await expect(page.locator('[id="dtlview_Last Name"]')).toHaveText(Last_name)
  37 |   await expect(page.locator('[id="dtlview_Company"]')).toHaveText(companyName);
  38 |   //  Logout from the application.
  39 |   await page.locator('[src="themes/softed/images/user.PNG"]').hover();
  40 |   await page.getByText("Sign Out").click();
  41 |   await page.waitForTimeout(2000);
  42 |     }
  43 | });
  44 | 
```