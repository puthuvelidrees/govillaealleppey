"""Browser regression: Escape closes the booking flow, even inside nested menus.

Run against the running preview with python3 tests/booking-modal-escape.test.py.
No booking or payment is submitted.
"""
import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        for width, height in [(1280, 1800), (390, 844)]:
            page = await browser.new_page(viewport={"width": width, "height": height})
            await page.goto("http://localhost:8080")
            for nested_control in ["#package", "#date", "#guests", None]:
                await page.get_by_role("button", name="Book Your Ride").locator("visible=true").first.click()
                if nested_control:
                    await page.locator(nested_control).click()
                await page.keyboard.press("Escape")
                await page.wait_for_timeout(250)
                assert await page.get_by_role("dialog").count() == 0, nested_control
                assert await page.get_by_role("listbox").count() == 0, nested_control
                assert await page.locator("[data-scroll-locked]").count() == 0, nested_control
                assert await page.evaluate("getComputedStyle(document.body).pointerEvents") != "none"
            print(f"Escape dismissal and reopening passed at {width}px")
            await page.close()
        await browser.close()


asyncio.run(main())