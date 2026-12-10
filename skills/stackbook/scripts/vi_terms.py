"""Vietnamese task words -> English skill keywords, so Vietnamese prompts match English skill descriptions."""
import re

VI_TERMS = {
    # documents & specs
    "đặc tả": "spec specification", "yêu cầu": "requirements", "tài liệu": "document docs",
    "báo cáo": "report", "biên bản": "minutes meeting", "cuộc họp": "meeting", "họp": "meeting",
    "câu chuyện người dùng": "user story", "tiêu chí chấp nhận": "acceptance criteria",
    "kịch bản kiểm thử": "test cases", "kiểm thử": "test testing", "ca kiểm thử": "test cases",
    "lộ trình": "roadmap", "kế hoạch sprint": "sprint planning", "quy trình": "process workflow bpmn",
    "luồng người dùng": "user flow", "luồng": "flow", "tính năng": "feature", "sản phẩm": "product",
    "phân tích đối thủ": "competitor analysis", "đối thủ": "competitor competitive",
    "nghiên cứu": "research", "phỏng vấn": "interview research", "khảo sát": "survey",
    "ý tưởng": "ideas brainstorm", "động não": "brainstorm",
    # diagrams & data
    "sơ đồ": "diagram", "lược đồ": "diagram schema", "cơ sở dữ liệu": "database",
    "biểu đồ": "chart visualization", "bảng điều khiển": "dashboard", "dữ liệu": "data",
    "thống kê": "statistics statistical", "truy vấn": "query sql", "doanh thu": "revenue metrics",
    "bảng tính": "spreadsheet excel", "chỉ số": "metrics kpi",
    # design & ui
    "thiết kế": "design", "giao diện": "ui interface screen", "màn hình": "screen", "khung dây": "wireframe",
    "nguyên mẫu": "prototype", "ảnh bìa": "thumbnail", "ảnh thu nhỏ": "thumbnail", "áp phích": "poster",
    "tờ rơi": "flyer", "logo": "logo brand", "thương hiệu": "brand",
    # social & content
    "bài đăng": "post", "đăng bài": "post", "chú thích": "caption", "kịch bản": "script",
    "nội dung": "content", "lịch nội dung": "content calendar", "chiến dịch": "campaign launch",
    "ra mắt": "launch", "bản tin": "newsletter email", "mạng xã hội": "social media",
    "video ngắn": "short form video", "phụ đề": "captions subtitles", "lồng tiếng": "voiceover",
    "bài thuyết trình": "presentation slides deck", "thuyết trình": "presentation slides",
    "trang chiếu": "slides", "người theo dõi": "followers growth",
}
VI_LETTERS = set("ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ")


VI_TASK_VERBS = ("viết", "vẽ", "tạo", "làm", "thiết kế", "soạn", "lập", "dựng", "phân tích", "tóm tắt", "chuyển", "lên kế hoạch")


def has_task_verb(text):
    """A Vietnamese task names what to make ('viết PRD', 'vẽ sơ đồ'); chat like 'mình chat bên claude code' does not."""
    low = text.lower()
    return any(re.search(rf"(?<!\w){v}(?!\w)", low) for v in VI_TASK_VERBS)


def is_vietnamese(text):
    return any(c in VI_LETTERS for c in text.lower())


def to_english(text):
    low = text.lower()
    return " ".join(en for vi, en in sorted(VI_TERMS.items(), key=lambda kv: -len(kv[0])) if vi in low)
