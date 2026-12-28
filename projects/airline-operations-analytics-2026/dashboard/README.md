# Streamlit dashboard

The lightweight GitHub dashboard uses only the published aggregate BTS extracts stored in the sibling `data/` directory.

Run from this folder:

```bash
pip install -r requirements.txt
streamlit run app.py
```

The app provides national monthly punctuality, October carrier scorecards, major-airport rankings, delay attribution, filters, a data explorer and CSV export.

This dashboard is based on published aggregate tables, not individual flight rows.
