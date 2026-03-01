import json
from urllib import error, request

import streamlit as st
import streamlit.components.v1 as components

API_URL = "http://localhost:8080/api/email/generate"

st.set_page_config(page_title="Email Reply Generator", page_icon="✉️", layout="centered")
st.title("Email Reply Generator")

if "generated_reply" not in st.session_state:
    st.session_state.generated_reply = ""
if "error" not in st.session_state:
    st.session_state.error = ""

email_content = st.text_area("Email Content", height=180)
tone = st.selectbox(
    "Tone (Optional)",
    ["", "Formal", "Casual", "Friendly", "Professional"],
    format_func=lambda value: "None" if value == "" else value,
)

if st.button("Generate Reply", use_container_width=True, disabled=not email_content.strip()):
    st.session_state.error = ""
    st.session_state.generated_reply = ""

    payload = {
        "emailContent": email_content,
        "tone": tone,
    }

    req = request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    with st.spinner("Generating reply..."):
        try:
            with request.urlopen(req, timeout=30) as response:
                body = response.read().decode("utf-8")
                st.session_state.generated_reply = body
        except error.HTTPError as http_error:
            st.session_state.error = f"Request failed with status {http_error.code}"
        except (error.URLError, TimeoutError):
            st.session_state.error = "Failed to connect to backend. Please verify the API is running."
        except Exception:
            st.session_state.error = "Failed to generate reply. Please try again."

if st.session_state.error:
    st.error(st.session_state.error)

if st.session_state.generated_reply:
    st.subheader("Generated Reply:")
    st.text_area(
        "Generated Reply",
        value=st.session_state.generated_reply,
        height=180,
        label_visibility="collapsed",
    )
    copy_button_html = f"""
    <div>
        <button
            onclick='navigator.clipboard.writeText({json.dumps(st.session_state.generated_reply)}).then(function() {{
                const msg = document.getElementById("copy-status");
                msg.style.display = "inline";
                setTimeout(function() {{ msg.style.display = "none"; }}, 1500);
            }});'
        >
            Copy to Clipboard
        </button>
        <span id="copy-status" style="display:none; margin-left: 0.6rem;">Copied!</span>
    </div>
    """
    components.html(copy_button_html, height=45)
