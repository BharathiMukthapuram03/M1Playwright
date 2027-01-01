# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: campaigns\createCampaigns.spec.js >> create campaign
- Location: tests\campaigns\createCampaigns.spec.js:205:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('[alt="Create Campaign..."]')
    - locator resolved to <img border="0" alt="Create Campaign..." title="Create Campaign..." src="themes/softed/images/btnL3Add.gif"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed

```

# Test source

```ts
  1  | class createCampaign{
  2  |     constructor(page){
  3  |         this.page=page
  4  |         this.lookup = '[alt="Create Campaign..."]';
  5  |     }
  6  |     async LookUp(){
> 7  |         await this.page.locator(this.lookup).click()
     |                                              ^ Error: locator.click: Test timeout of 60000ms exceeded.
  8  |     }
  9  | }
  10 | export default createCampaign
```