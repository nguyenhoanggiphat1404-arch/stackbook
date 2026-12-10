"""1000 prompts across domains (100 here, 400 in hook_cases_extra.py, 500 from common Vietnamese jobs in hook_cases_vn.py): should the popup hook fire?

FIRE  = a real task where 2+ installed skills could help
QUIET = a task no installed skill covers, a question, small talk or a follow-up
Run: python3 tests/hook_cases.py
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
HOOK = os.path.join(HERE, "..", "skills", "stackbook", "scripts", "suggest.py")
NOTE = "<system-reminder>The user's timezone is Asia/Saigon (UTC+07:00). Message sent at Sat 2026-12-05 23:25 local time.</system-reminder>"

FIRE = [
    # product & BA
    "write a PRD for a new loyalty points feature", "viết PRD cho tính năng tích điểm mới",
    "write user stories for the refund flow", "viết user story cho chức năng hoàn tiền",
    "write acceptance criteria for the login screen", "draw a BPMN process for loan approval",
    "vẽ sơ đồ use case cho hệ thống đặt vé", "draw an ERD for a hospital booking database",
    "create a sequence diagram for the payment API call", "write test cases for the signup form",
    "viết test case cho màn hình đăng nhập", "turn these meeting notes into minutes with action items",
    "make a roadmap for next quarter's features", "plan the sprint for the next two weeks",
    "write a BRD for the new inventory system", "make an HTML wireframe for the settings page",
    # data
    "build a dashboard of monthly revenue by region", "make a chart of sales over the last year",
    "write a SQL query for top customers by spend", "explore this dataset and check data quality",
    "vẽ biểu đồ doanh thu theo tháng từ file csv", "run a statistical analysis on survey results",
    # design
    "critique the design of this landing page mockup", "review this screen for accessibility issues",
    "write UX copy for the empty state of the inbox", "design a youtube thumbnail for my cooking video",
    "make an instagram carousel about saving money", "create a flyer for a weekend book fair in Canva",
    # social & content
    "write a TikTok script for a skincare brand", "viết kịch bản tiktok cho quán cà phê",
    "write a LinkedIn post about finishing my internship", "plan a content calendar for next month",
    "write captions for five instagram posts", "build a hashtag strategy for a bakery account",
    "write a newsletter about our product launch", "write a twitter thread about productivity",
    "plan a product launch campaign on social media", "write a reels script for a gym promo",
    # documents & files
    "make a slide deck summarising this quarterly report", "convert this report into a PDF with a cover page",
    "create an excel spreadsheet to track monthly expenses", "write a Word document with tracked changes",
    # research & strategy
    "do a competitor analysis of three coffee chains", "brainstorm ideas for a new study app",
    "synthesize these user interview notes into insights", "write a stakeholder update for leadership",
    # video & misc
    "create a short animated video explaining our app", "add captions to my podcast video clips",
    "write a voiceover script for a product demo", "review my essay for AI-sounding writing",
]

QUIET = [
    # tasks no installed skill covers
    "give me a recipe for beef pho", "nấu canh chua cá lóc như thế nào cho ngon",
    "translate hello into Japanese", "what's the weather tomorrow in Saigon",
    "fix my bike chain", "plan a 3 day trip to Da Lat", "recommend a good sci-fi novel",
    "solve 2x + 3 = 11", "write a birthday message for my mom", "which phone should I buy under 10 million",
    "explain how photosynthesis works", "convert 30 degrees celsius to fahrenheit",
    "tips for sleeping better", "teach me 10 HSK 2 words", "how many days until new year",
    "đặt lịch tập gym 3 buổi một tuần", "gợi ý quà sinh nhật cho bạn gái",
    "what is the capital of Australia", "summarise the history of Rome in 3 lines", "tell me a joke",
    # questions about the tool or the work
    "mình chat bên claude code được không", "có lỗ hổng nào không", "cái này là sao",
    "what does this hook do?", "is the plugin installed?", "can you explain the popup?",
    "tại sao popup không hiện", "how does StackBook find my skills?", "skill nào tốt hơn?",
    "does this work on Windows?",
    # small talk & follow-ups
    "cảm ơn nha", "thanks!", "ok sounds good", "fix tiếp", "sửa đi", "yes do it",
    "làm tiếp đi", "nice", "ok đó", "good morning",
    "continue", "next", "chốt cái đó", "ừ", "perfect thanks", "hello",
    "đúng rồi", "không cần", "stop", "wait",
]


def fires(prompt):
    out = subprocess.run([sys.executable, HOOK], input=json.dumps({"prompt": NOTE + prompt}),
                         capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    return bool(out.stdout.strip())


if __name__ == "__main__":
    sys.path.insert(0, HERE)
    import hook_cases_extra as extra, hook_cases_vn as vn
    FIRE += extra.FIRE + vn.FIRE
    QUIET += extra.QUIET + vn.QUIET
    total = len(FIRE) + len(QUIET)
    assert total == 1000 and len(set(FIRE + QUIET)) == total, total
    with ThreadPoolExecutor(8) as pool:
        fired = dict(zip(FIRE + QUIET, pool.map(fires, FIRE + QUIET)))
    missed = [p for p in FIRE if not fired[p]]
    wrong = [p for p in QUIET if fired[p]]
    print(f"Should fire : {len(FIRE) - len(missed)}/{len(FIRE)} fired")
    print(f"Should stay quiet: {len(QUIET) - len(wrong)}/{len(QUIET)} quiet")
    print(f"Total correct: {total - len(missed) - len(wrong)}/{total}")
    # Every 5th case is the held-out exam: judge changes by it, never tune rules to it.
    exam_f, exam_q = FIRE[::5], QUIET[::5]
    print(f"Held-out exam: missed {sum(not fired[p] for p in exam_f)}/{len(exam_f)}, "
          f"extra {sum(fired[p] for p in exam_q)}/{len(exam_q)}")
    for p in missed:
        print("  MISSED:", p)
    for p in wrong:
        print("  WRONG POPUP:", p)
