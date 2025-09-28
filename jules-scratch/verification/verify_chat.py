import asyncio
import random
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        user1_context = await browser.new_context()
        user2_context = await browser.new_context()
        user1_page = await user1_context.new_page()
        user2_page = await user2_context.new_page()

        rand_id = random.randint(1000, 9999)
        user1_name = f"user1_{rand_id}"
        user1_email = f"user1_{rand_id}@test.com"
        user2_name = f"user2_{rand_id}"
        user2_email = f"user2_{rand_id}@test.com"

        try:
            # --- User 1 Registration ---
            await user1_page.goto("http://localhost:3000")
            await user1_page.get_by_role("button", name="إنشاء حساب جديد").click()
            await user1_page.get_by_placeholder("اسم المستخدم").fill(user1_name)
            await user1_page.get_by_placeholder("البريد الإلكتروني").fill(user1_email)
            await user1_page.get_by_placeholder("كلمة المرور").fill("password123")
            await user1_page.get_by_role("button", name="إنشاء الحساب").click()
            await expect(user1_page.get_by_text("BasemApp")).to_be_visible(timeout=10000)

            # --- User 2 Registration ---
            await user2_page.goto("http://localhost:3000")
            await user2_page.get_by_role("button", name="إنشاء حساب جديد").click()
            await user2_page.get_by_placeholder("اسم المستخدم").fill(user2_name)
            await user2_page.get_by_placeholder("البريد الإلكتروني").fill(user2_email)
            await user2_page.get_by_placeholder("كلمة المرور").fill("password123")
            await user2_page.get_by_role("button", name="إنشاء الحساب").click()
            await expect(user2_page.get_by_text("BasemApp")).to_be_visible(timeout=10000)

            # --- User 1 starts a chat with User 2 ---
            await user1_page.get_by_placeholder("ابحث عن مستخدم بالاسم أو البريد...").fill(user2_name)
            await user1_page.get_by_role("button", name="محادثة").click()
            await expect(user1_page.get_by_role("heading", name=user2_name, level=2)).to_be_visible()

            # --- Real-time Messaging Test ---
            msg1_text = "Hello User 2! This is the first message."
            await user1_page.get_by_placeholder("اكتب رسالة...").fill(msg1_text)
            send_button_user1 = user1_page.locator(".message-input-area button")
            await expect(send_button_user1).to_be_enabled()
            await send_button_user1.click()

            # User 2 opens the chat and sees the message
            await user2_page.get_by_text(user1_name).click()
            await expect(user2_page.get_by_text(msg1_text)).to_be_visible()

            msg2_text = "And this is the second."
            await user1_page.get_by_placeholder("اكتب رسالة...").fill(msg2_text)
            await send_button_user1.click()
            await expect(user2_page.get_by_text(msg2_text)).to_be_visible()

            # --- Message Deletion Test ---
            user1_page.on("dialog", lambda dialog: dialog.accept())
            message_to_delete = user1_page.locator(".message-bubble", has_text=msg1_text)
            await message_to_delete.hover()
            await message_to_delete.get_by_title("حذف الرسالة").click(force=True)

            # Verify the message is deleted for both users
            await expect(user1_page.get_by_text(msg1_text)).not_to_be_visible()
            await expect(user2_page.get_by_text(msg1_text)).not_to_be_visible()

            # --- Typing Indicator Test ---
            await user1_page.get_by_placeholder("اكتب رسالة...").press("T")
            await expect(user2_page.get_by_text("يكتب...")).to_be_visible()
            await asyncio.sleep(3) # Wait for typing to timeout
            await expect(user2_page.get_by_text("يكتب...")).not_to_be_visible()

            # Take a screenshot showing the final state (one message deleted)
            await user1_page.screenshot(path="jules-scratch/verification/chat_verification.png")

        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(main())