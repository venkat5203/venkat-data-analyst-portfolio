# Dashboard overview

The complete local bundle includes a Streamlit + Plotly dashboard with:

1. National on-time trend (January–October 2026) and comparable Jan–Oct history.
2. Marketing-carrier scorecard with punctuality, cancellation and delay-attribution measures.
3. Major-airport rankings, same-airport prior-year comparison and carrier × airport heatmap.
4. Delay-cause profile and operational follow-up notes.
5. Data-quality and coverage notes.

Run locally from the complete project root:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
```

The dashboard uses official published aggregate tables; it does not present them as individual flight records.
